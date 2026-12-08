import './env.js';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { cloudinary } from './cloudinary.js';
import { client, db } from './db.js';

const [directory, flag] = process.argv.slice(2);
if (!directory || (flag && flag !== '--images')) throw new Error('npm run import -- <backup-directory> [--images]');
function decode(value) {
  if ('mapValue' in value) return fields(value.mapValue.fields || {});
  if ('arrayValue' in value) return (value.arrayValue.values || []).map(decode);
  if ('timestampValue' in value) return new Date(value.timestampValue);
  if ('integerValue' in value) return Number(value.integerValue);
  for (const key of ['doubleValue','stringValue','booleanValue','nullValue']) if (key in value) return value[key];
  throw new Error('Unsupported Firestore field: ' + Object.keys(value)[0]);
}
function fields(input) {
  return Object.fromEntries(Object.entries(input).map(([key,value]) => [key, decode(value)]));
}
try {
  let found = false;
  for (const name of ['products','news','orders','contacts']) {
    let contents;
    try { contents = await readFile(resolve(directory,name+'.json'),'utf8'); }
    catch (error) { if (error.code === 'ENOENT') continue; throw error; }
    found = true;
    const docs = JSON.parse(contents.replace(/^\uFEFF/, ''));
    const collection = db.collection(name);
    let inserted = 0, images = 0;
    for (const doc of docs) {
      const id = doc.name.split('/').pop();
      const data = fields(doc.fields);
      const result = await collection.updateOne({_id:id},{$setOnInsert:data},{upsert:true});
      inserted += result.upsertedCount;
      if (flag && data.imageUrl && new URL(data.imageUrl).hostname === 'firebasestorage.googleapis.com' &&
          await collection.findOne({_id:id,imageUrl:data.imageUrl})) {
        const image = await cloudinary.uploader.upload(data.imageUrl, {
          public_id:'hoaquasach/import/'+name+'/'+id, overwrite:false, resource_type:'image'
        });
        await collection.updateOne({_id:id,imageUrl:data.imageUrl},{$set:{imageUrl:image.secure_url}});
        images++;
      }
    }
    console.log(name, {read:docs.length,inserted,images});
  }
  if (!found) throw new Error('No backup collections found');
} finally { await client.close(); }
