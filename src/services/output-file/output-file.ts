import * as fs from 'fs';
import * as path from 'path';

export function output(data: string, outputPath: string){
  const fullPath = path.resolve(outputPath);
  fs.writeFileSync(fullPath, data, 'utf8');
}