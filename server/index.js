import express from 'express';
import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { rateLimit } from 'express-rate-limit';
import { cloudinary } from './cloudinary.js';
import { z } from 'zod';
import { db } from './db.js';

export const app = express();
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;
if (!adminEmail || !adminPassword) throw new Error('Configure ADMIN_EMAIL and ADMIN_PASSWORD');
const digest = value => createHash('sha256').update(value).digest();
const sessions = db.collection('adminSessions');
const cookieSecure = process.env.COOKIE_SECURE === 'true' ? true
  : process.env.COOKIE_SECURE === 'false' ? false
  : process.env.NODE_ENV === 'production';
const cookie = { httpOnly: true, sameSite: 'strict', secure: cookieSecure, path: '/api' };
app.disable('x-powered-by');
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  // Require a same-origin browser request for mutations, including raw image uploads.
  if (!['GET','HEAD'].includes(req.method) && req.get('X-Shop-Request') !== '1') return res.sendStatus(403);
  next();
});
app.use(express.json({ limit: '1mb' }));
async function session(req) {
  const token = /(?:^|;\s*)shop_session=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie || '')?.[1];
  return token && sessions.findOne({ _id: digest(token).toString('hex'), expires: { $gt: new Date() } });
}
async function admin(req, res, next) {
  if (!await session(req)) return res.status(401).json({ error: 'Vui lòng đăng nhập.' });
  next();
}
app.get('/api/session', async (req,res) => res.json(await session(req) ? {email: adminEmail} : null));
app.post('/api/session', rateLimit({windowMs: 60000, limit: 12}), async (req,res) => {
  const { email, password } = req.body || {};
  if (typeof password !== 'string' || !timingSafeEqual(digest(password), digest(adminPassword)) || email !== adminEmail)
    return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng.' });
  const token = randomBytes(32).toString('hex');
  const maxAge = 8 * 3600000;
  await sessions.insertOne({_id: digest(token).toString('hex'), expires: new Date(Date.now()+maxAge)});
  res.cookie('shop_session',token,{...cookie,maxAge}).json({email});
});
app.delete('/api/session', async (req,res) => {
  const current = await session(req);
  if(current) await sessions.deleteOne({_id:current._id});
  res.clearCookie('shop_session',cookie).sendStatus(204);
});
app.post('/api/images', admin, express.raw({type:['image/jpeg','image/png','image/webp','image/gif'],limit:'5mb'}), async (req,res) => {
  const cloudinaryKeys = ['CLOUDINARY_CLOUD_NAME','CLOUDINARY_API_KEY','CLOUDINARY_API_SECRET'];
  if (cloudinaryKeys.some(key => !process.env[key]?.trim())) {
    return res.status(503).json({error:'Cloudinary chưa được cấu hình trong .env.'});
  }
  if (!Buffer.isBuffer(req.body) || !req.body.length) return res.sendStatus(415);
  const image = await new Promise((resolve,reject) => {
    cloudinary.uploader.upload_stream({folder:'hoaquasach',resource_type:'image',allowed_formats:['jpg','png','webp','gif']},
      (error,result) => error ? reject(error) : resolve(result)).end(req.body);
  });
  res.status(201).json({url:image.secure_url});
});

const str = z.string();
const product = z.object({name:str.min(1),price:z.number().nonnegative(),description:str,category:str,
  imageUrl:str,unit:str.optional(),stock:z.number().nonnegative().optional(),sku:str.optional(),
  origin:str.optional(),isNew:z.boolean().optional(),discount:z.number().optional()});
const news = z.object({title:str.min(1),content:str,imageUrl:str,author:str});
const contact = z.object({name:str.min(1),email:str.email(),message:str});
const order = z.object({customerName:str.min(1),phone:str.min(1),address:str,notes:str.optional(),productSummary:str.min(1),
  totalPrice:z.number().nonnegative(),status:z.enum(['Pending','Processing','Shipped','Completed','Cancelled'])});
app.get('/api/dashboard',admin,async (_req,res) => {
  const [productCount, newsCount, pendingOrderCount] = await Promise.all([
    db.collection('products').countDocuments(), db.collection('news').countDocuments(),
    db.collection('orders').countDocuments({status:'Pending'})
  ]);
  res.json({productCount,newsCount,pendingOrderCount});
});
const expose = ({_id,...fields}) => ({...fields,id:_id});
for (const [name,schema] of Object.entries({products:product,news,orders:order,contacts:contact})) {
  const records = db.collection(name);
  const route = '/api/'+name;
  const catalog = name === 'products' || name === 'news';
  const allow = (_req,_res,next) => next();
  app.get(route,catalog ? allow : admin, async (req,res) => {
    const filter = {};
    for(const key of ['category','status']) if(typeof req.query[key] === 'string') filter[key]=req.query[key];
    if(typeof req.query.exclude === 'string') filter._id={$ne:req.query.exclude};
    const cursor=records.find(filter).sort({createdAt:-1,_id:1});
    if(req.query.limit) cursor.limit(z.coerce.number().int().min(1).max(100).parse(req.query.limit));
    res.json((await cursor.toArray()).map(expose));
  });
  app.get(route+'/:id',catalog ? allow : admin, async (req,res) => {
    const row=await records.findOne({_id:req.params.id});
    if(!row) return res.sendStatus(404);
    res.json(expose(row));
  });
  app.post(route,catalog ? admin : rateLimit({windowMs:60000,limit:60}), async (req,res) => {
    const data=schema.parse(req.body);
    if(name==='orders') data.status='Pending';
    const id=randomUUID();
    await records.insertOne({...data,_id:id,createdAt:new Date()});
    res.status(201).json({id});
  });
  app.patch(route+'/:id',admin, async (req,res) => {
    const changes=schema.partial().parse(req.body);
    const result=await records.updateOne({_id:req.params.id},{$set:changes});
    res.sendStatus(result.matchedCount ? 204 : 404);
  });
  app.delete(route+'/:id',admin, async (req,res) => {
    const result=await records.deleteOne({_id:req.params.id});
    res.sendStatus(result.deletedCount ? 204 : 404);
  });
}
app.use((err,req,res,next) => {
  const status = err instanceof z.ZodError ? 400 : err.status || 500;
  console.error(req.method,req.path,err.name || status);
  res.status(status).json({error:status >= 500 ? 'Lỗi máy chủ.' : 'Yêu cầu không hợp lệ.'});
});
await sessions.createIndex({expires:1},{expireAfterSeconds:0});
