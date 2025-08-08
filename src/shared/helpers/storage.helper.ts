export const getStorageFileUrl = ({ bucket, key }: { bucket: string; key: string }): string => {
  //   return `${constants.S3.ENDPOINT.replace(/\/$/, '')}/${bucket}/${key.replace(/^\//, '')}`;
  return `https://${bucket}.s3.amazonaws.com/${key}`;
};
