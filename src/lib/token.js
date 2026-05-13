const jwt = require("jsonwebtoken");

exports.createAccessToken = async(userId, role, tokenversion) => {
  const payload = { sub: userId, role, tokenversion };
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: "30m",
  });
}

exports.createRefreshToken = async(userId, tokenversion) => {
  const payload = { sub: userId, tokenversion };
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: "7d",
  });
}

exports.verifyAccessToken = async(token) => {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
}

exports.verifyRefreshToken = async(token) => {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
}
