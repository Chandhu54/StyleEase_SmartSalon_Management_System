import bcrypt from "bcryptjs";

const password = "Chandu23";

const hash = await bcrypt.hash(password, 10);
console.log(hash);
