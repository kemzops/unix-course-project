export default (error, req, res, next) => {
  console.error("[EXPRESS] Error: ", error);
  return res.status(500).send("Server error");
};
