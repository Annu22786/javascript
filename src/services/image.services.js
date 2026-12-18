const imagekit = require('@imagekit/nodejs');

const Imagekit = new imagekit ({
  privateKey : "private_nz7LhcaTiTxF6eIjarQszqK1/zY="
});
async function uploadfile (buffer){
  const result = await Imagekit.files.upload({
    file : buffer.toString("base64"),
    fileName : "imagekit"
  });
  return result;
};

module.exports = uploadfile;