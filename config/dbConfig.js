const dns = require("dns");
const mongoose = require("mongoose");

const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  console.error("❌ MONGO_URL is not set. Add it to your .env file.");
  process.exit(1);
}

// Fail fast instead of buffering queries forever when the DB is unreachable
const options = { serverSelectionTimeoutMS: 15000 };

const connect = () => mongoose.connect(MONGO_URL, options);

connect()
  .then(() => console.log("✅ MongoDB Connected:", mongoose.connection.name))
  .catch((err) => {
    // "mongodb+srv://" URLs need a DNS SRV lookup. Some Windows/ISP/router DNS
    // resolvers refuse SRV queries (querySrv ECONNREFUSED / ETIMEOUT), so retry
    // once using public DNS servers.
    const isSrvDnsError =
      MONGO_URL.startsWith("mongodb+srv://") &&
      /querySrv|ENOTFOUND|ECONNREFUSED|ETIMEOUT/.test(err.message);

    if (!isSrvDnsError) throw err;

    console.warn(
      "⚠️  SRV DNS lookup failed (" + err.message + "). Retrying with public DNS...",
    );
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
    return connect().then(() =>
      console.log("✅ MongoDB Connected (public DNS):", mongoose.connection.name),
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err.message);
    console.error(
      "   Check MONGO_URL credentials and that your IP is allowed in Atlas → Network Access.",
    );
  });

// Only report drops after a successful connection (not during the initial retry)
mongoose.connection.once("connected", () => {
  mongoose.connection.on("disconnected", () => console.warn("⚠️  MongoDB disconnected"));
});
