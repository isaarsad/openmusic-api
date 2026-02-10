import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import config from '../../../utils/config.js';
import UploadsValidator from '../validator/upload-validator.js';

class UploadService {
  constructor() {
    this._S3 = new S3Client({
      region: config.s3.region,
      credentials: {
        accessKeyId: config.s3.accessKeyId,
        secretAccessKey: config.s3.secretAccessKey,
      },
    });
  }

  async writeFile(file) {
    await UploadsValidator.validateImageHeaders(file.buffer);

    const filename = `${Date.now()}-${file.originalname.replace(/\s/g, '-')}`;

    const parameter = new PutObjectCommand({
      Bucket: config.s3.bucketName,
      Key: filename,
      Body: file.buffer,
      ContentType: file.mimetype,
    });

    await this._S3.send(parameter);

    return `https://${config.s3.bucketName}.s3.${config.s3.region}.amazonaws.com/${filename}`;
  }
}

export default new UploadService();
