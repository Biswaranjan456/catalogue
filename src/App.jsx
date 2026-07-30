import React, { useState, useEffect } from "react";
import {
  Send,
  CheckCircle,
  User,
  Phone,
  Mail,
  MapPin,
  Lock,
  Download,
  Trash2,
} from "lucide-react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { sendLog } from "./services/logSentinel";

// Images import
// import img1 from "./assets/images/img1.png";
import jagAll from "./assets/images/jagAll.jpeg";
import jagAll2 from "./assets/images/jagAll2.jpeg";
import jagAll3 from "./assets/images/jagAll3.jpeg";
import jagAllSri2 from "./assets/images/jagAllSri2.jpeg";
import jagAllSri3 from "./assets/images/jagAllSri3.jpeg";
import jagAllSri4 from "./assets/images/jagAllSri4.jpeg";
import jagAllSri5 from "./assets/images/jagAllSri5.jpeg";
import jagAllSri6 from "./assets/images/jagAllSri6.jpeg";
import jagAllSri7 from "./assets/images/jagAllSri7.jpeg";
import jagSingle from "./assets/images/jagSingle.jpeg";
import jagSingle2 from "./assets/images/jagSingle2.jpeg";
import jagSingle3 from "./assets/images/jagSingle3.jpeg";
import jagSingle4 from "./assets/images/jagSingle4.jpeg";
import jagSingleSri from "./assets/images/jagSingleSri.jpeg";
import jagSingleSri2 from "./assets/images/jagSingleSri2.jpeg";

const JagannathCatalog = () => {
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({
    wood: "",
    size: "",
    totalPrice: 0,
    customerName: "",
    phone: "",
    email: "",
    address: "",
  });
  const [allOrders, setAllOrders] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const CORRECT_PASSWORD = "123456";

  // Load orders function
  const loadOrders = async () => {
    setLoading(true);

    try {
      const q = query(collection(db, "orders"), orderBy("timestamp", "desc"));
      const querySnapshot = await getDocs(q);

      const orders = [];
      querySnapshot.forEach((docSnap) => {
        orders.push({ id: docSnap.id, ...docSnap.data() });
      });

      setAllOrders(orders);

      // ✅ LogSentinel
      await sendLog(
        "INFO",
        "catalogue-frontend",
        `Loaded ${orders.length} orders from Firebase`,
      );
    } catch (error) {
      console.error("Error loading orders:", error);

      // ✅ LogSentinel
      await sendLog(
        "ERROR",
        "catalogue-frontend",
        `Failed to load orders: ${error.message}`,
      );
    }

    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) {
      loadOrders();
    }
  }, [isAdmin]);

  useEffect(() => {
    if (logoClickCount >= 3) {
      setShowPasswordPrompt(true);
      setLogoClickCount(0);
    }
  }, [logoClickCount]);

  const handleLogoClick = () => {
    setLogoClickCount((prev) => prev + 1);
    setTimeout(() => setLogoClickCount(0), 2000);
  };

  const handlePasswordSubmit = async () => {
    if (adminPassword === CORRECT_PASSWORD) {
      // ✅ LogSentinel
      await sendLog("INFO", "catalogue-frontend", "Admin logged in");

      setIsAdmin(true);
      setShowPasswordPrompt(false);
      setAdminPassword("");
    } else {
      // ✅ LogSentinel
      await sendLog(
        "WARN",
        "catalogue-frontend",
        "Invalid admin password attempt",
      );
      alert("Wrong Password!");
      setAdminPassword("");
    }
  };

  const products = [
    {
      id: 1,
      number: "001",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional plain Style",
      image: jagAll,
      prices: {
        "Neem Wood": {
          "6 inch": 4500,
          "8 inch": 7500,
          "10 inch": 9500,
          "12 inch": 12000,
          "18 inch": 16500,
          "24 inch": 20000,
        },
        "Random Wood": {
          "6 inch": 2500,
          "8 inch": 4000,
          "10 inch": 5800,
          "12 inch": 8000,
          "18 inch": 10800,
          "24 inch": 12000,
        },
      },
    },
    {
      id: 2,
      number: "002",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional Plain Style",
      image: jagAll2,
      prices: {
        "Neem Wood": {
          "6 inch": 4500,
          "8 inch": 7500,
          "10 inch": 9500,
          "12 inch": 12000,
          "18 inch": 16500,
          "24 inch": 20000,
        },
        "Random Wood": {
          "6 inch": 2500,
          "8 inch": 4000,
          "10 inch": 5800,
          "12 inch": 8000,
          "18 inch": 10800,
          "24 inch": 12000,
        },
      },
    },
    {
      id: 3,
      number: "003",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional plain Style",
      image: jagAll3,
      prices: {
        "Neem Wood": {
          "6 inch": 4500,
          "8 inch": 7500,
          "10 inch": 9500,
          "12 inch": 12000,
          "18 inch": 16500,
          "24 inch": 20000,
        },
        "Random Wood": {
          "6 inch": 2800,
          "8 inch": 4400,
          "10 inch": 6000,
          "12 inch": 8000,
          "18 inch": 14400,
          "24 inch": 24000,
        },
      },
    },
    {
      id: 4,
      number: "004",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional Sri Mandira Style",
      image: jagAllSri2,
      prices: {
        "Neem Wood": {
          "6 inch": 7500,
          "8 inch": 9500,
          "10 inch": 11500,
          "12 inch": 15000,
          "18 inch": 20000,
          "24 inch": 30000,
        },
        "Random Wood": {
          "6 inch": 5800,
          "8 inch": 7400,
          "10 inch": 9000,
          "12 inch": 12000,
          "18 inch": 16400,
          "24 inch": 24000,
        },
      },
    },
    {
      id: 5,
      number: "005",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional Sri Mandira Style",
      image: jagAllSri3,
      prices: {
        "Neem Wood": {
          "6 inch": 7500,
          "8 inch": 9500,
          "10 inch": 11500,
          "12 inch": 15000,
          "18 inch": 20000,
          "24 inch": 30000,
        },
        "Random Wood": {
          "6 inch": 5800,
          "8 inch": 7400,
          "10 inch": 9000,
          "12 inch": 12000,
          "18 inch": 16400,
          "24 inch": 24000,
        },
      },
    },
    {
      id: 6,
      number: "006",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional Sri Mandira Style",
      image: jagAllSri4,
      prices: {
        "Neem Wood": {
          "6 inch": 4500,
          "8 inch": 7500,
          "10 inch": 9500,
          "12 inch": 12000,
          "18 inch": 16500,
          "24 inch": 20000,
        },
        "Random Wood": {
          "6 inch": 2500,
          "8 inch": 4000,
          "10 inch": 5800,
          "12 inch": 8000,
          "18 inch": 10800,
          "24 inch": 12000,
        },
      },
    },
    {
      id: 7,
      number: "007",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional Sri Mandira Style",
      image: jagAllSri5,
      prices: {
        "Neem Wood": {
          "6 inch": 7500,
          "8 inch": 9500,
          "10 inch": 11500,
          "12 inch": 15000,
          "18 inch": 20000,
          "24 inch": 30000,
        },
        "Random Wood": {
          "6 inch": 5800,
          "8 inch": 7400,
          "10 inch": 9000,
          "12 inch": 12000,
          "18 inch": 16400,
          "24 inch": 24000,
        },
      },
    },
    {
      id: 8,
      number: "008",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional Sri Mandira Style",
      image: jagAllSri6,
      prices: {
        "Neem Wood": {
          "6 inch": 4500,
          "8 inch": 7500,
          "10 inch": 9500,
          "12 inch": 12000,
          "18 inch": 16500,
          "24 inch": 20000,
        },
        "Random Wood": {
          "6 inch": 3500,
          "8 inch": 5400,
          "10 inch": 7200,
          "12 inch": 9600,
          "18 inch": 12400,
          "24 inch": 26000,
        },
      },
    },
    {
      id: 9,
      number: "009",
      name: "Jagannath Balabhadra Subhadra Set",
      style: "Traditional Sri Mandira Style",
      image: jagAllSri7,
      prices: {
        "Neem Wood": {
          "6 inch": 7500,
          "8 inch": 9500,
          "10 inch": 11500,
          "12 inch": 15000,
          "18 inch": 20000,
          "24 inch": 30000,
        },
        "Random Wood": {
          "6 inch": 5800,
          "8 inch": 7400,
          "10 inch": 9000,
          "12 inch": 12000,
          "18 inch": 16400,
          "24 inch": 24000,
        },
      },
    },
    {
      id: 10,
      number: "010",
      name: "Jagannath single Statue",
      style: "Traditional Plain Style",
      image: jagSingle2,
      prices: {
        "Neem Wood": {
          "6 inch": 3000,
          "8 inch": 4500,
          "10 inch": 6000,
          "12 inch": 8200,
          "18 inch": 10400,
          "24 inch": 12200,
        },
        "Random Wood": {
          "6 inch": 2200,
          "8 inch": 3200,
          "10 inch": 4200,
          "12 inch": 5600,
          "18 inch": 7600,
          "24 inch": 10400,
        },
      },
    },
    {
      id: 11,
      number: "011",
      name: "Jagannath single Statue",
      style: "Traditional Sri Mandira Style",
      image: jagSingle,
      prices: {
        "Neem Wood": {
          "6 inch": 3500,
          "8 inch": 4800,
          "10 inch": 6000,
          "12 inch": 8200,
          "18 inch": 10400,
          "24 inch": 12200,
        },
        "Random Wood": {
          "6 inch": 2600,
          "8 inch": 3400,
          "10 inch": 4200,
          "12 inch": 5600,
          "18 inch": 7600,
          "24 inch": 10400,
        },
      },
    },
    {
      id: 12,
      number: "012",
      name: "Jagannath single Statue",
      style: "Traditional Plain Style",
      image: jagSingle2,
      prices: {
        "Neem Wood": {
          "6 inch": 3500,
          "8 inch": 4800,
          "10 inch": 6000,
          "12 inch": 8200,
          "18 inch": 10400,
          "24 inch": 12200,
        },
        "Random Wood": {
          "6 inch": 2600,
          "8 inch": 3400,
          "10 inch": 4200,
          "12 inch": 5600,
          "18 inch": 7600,
          "24 inch": 10400,
        },
      },
    },
    {
      id: 13,
      number: "013",
      name: "Jagannath single Statue",
      style: "Traditional Plain Style",
      image: jagSingle3,
      prices: {
        "Neem Wood": {
          "6 inch": 4200,
          "8 inch": 5400,
          "10 inch": 6800,
          "12 inch": 8200,
          "18 inch": 10400,
          "24 inch": 12200,
        },
        "Random Wood": {
          "6 inch": 2600,
          "8 inch": 3400,
          "10 inch": 4200,
          "12 inch": 5600,
          "18 inch": 7600,
          "24 inch": 9400,
        },
      },
    },
    {
      id: 14,
      number: "014",
      name: "Jagannath single Statue",
      style: "Traditional PlainStyle",
      image: jagSingle4,
      prices: {
        "Neem Wood": {
          "6 inch": 4800,
          "8 inch": 5400,
          "10 inch": 6800,
          "12 inch": 8200,
          "18 inch": 10400,
          "24 inch": 14200,
        },
        "Random Wood": {
          "6 inch": 3640,
          "8 inch": 4960,
          "10 inch": 5400,
          "12 inch": 6000,
          "18 inch": 9800,
          "24 inch": 10200,
        },
      },
    },
    {
      id: 15,
      number: "015",
      name: "Jagannath single Statue",
      style: "Traditional Sri Mandira Style",
      image: jagSingleSri,
      prices: {
        "Neem Wood": {
          "6 inch": 5000,
          "8 inch": 6000,
          "10 inch": 8000,
          "12 inch": 10000,
          "18 inch": 12400,
          "24 inch": 15200,
        },
        "Random Wood": {
          "6 inch": 4000,
          "8 inch": 5400,
          "10 inch": 7600,
          "12 inch": 8800,
          "18 inch": 10400,
          "24 inch": 11800,
        },
      },
    },
    {
      id: 16,
      number: "016",
      name: "Jagannath single Statue",
      style: "Traditional Sri Mandira Style",
      image: jagSingleSri2,
      prices: {
        "Neem Wood": {
          "6 inch": 5000,
          "8 inch": 6000,
          "10 inch": 8000,
          "12 inch": 10000,
          "18 inch": 12400,
          "24 inch": 15200,
        },
        "Random Wood": {
          "6 inch": 4000,
          "8 inch": 5400,
          "10 inch": 7600,
          "12 inch": 8800,
          "18 inch": 10400,
          "24 inch": 11800,
        },
      },
    },
  ];

  const woodTypes = ["Neem Wood", "Random Wood"];
  const sizes = [
    "6 inch",
    "8 inch",
    "10 inch",
    "12 inch",
    "18 inch",
    "24 inch",
  ];

  const selectProduct = (product) => {
    setCurrentProduct(product);
    setFormData({
      wood: "",
      size: "",
      totalPrice: 0,
      customerName: "",
      phone: "",
      email: "",
      address: "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleWoodChange = (wood) => {
    setFormData((prev) => {
      const newData = { ...prev, wood };
      if (prev.size && currentProduct) {
        newData.totalPrice = currentProduct.prices[wood][prev.size];
      }
      return newData;
    });
  };

  const handleSizeChange = (size) => {
    setFormData((prev) => {
      const newData = { ...prev, size };
      if (prev.wood && currentProduct) {
        newData.totalPrice = currentProduct.prices[prev.wood][size];
      }
      return newData;
    });
  };

  const handleSubmit = async () => {
    console.log("handlesubmit");
    await sendLog("INFO", "catalogue-frontend", "handleSubmit reached");
    await sendLog("INFO", "catalogue-frontend", "Order button clicked");
    if (
      !formData.wood ||
      !formData.size ||
      !formData.customerName ||
      !formData.phone ||
      !formData.email ||
      !formData.address
    ) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "orders"), {
        productNumber: currentProduct.number,
        productName: currentProduct.name,
        productStyle: currentProduct.style,
        wood: formData.wood,
        size: formData.size,
        totalPrice: formData.totalPrice,
        customerName: formData.customerName,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        timestamp: new Date().toISOString(),
        createdAt: new Date().toLocaleString("en-IN"),
      });

      await sendLog(
        "INFO",
        "catalogue-frontend",
        `Order submitted successfully. Product: ${currentProduct.number}, Customer: ${formData.customerName}`,
      );
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setCurrentProduct(null);
      }, 3000);
    } catch (error) {
      await sendLog(
    "ERROR",
    "catalogue-frontend",
    `Order submission failed: ${error.message}`
  );
      console.error("Order submit error:", error);
      alert("Error submitting order!");
    }
    setLoading(false);
  };

  const downloadCSV = () => {
    const headers = [
      "Date",
      "Product #",
      "Product",
      "Style",
      "Customer",
      "Phone",
      "Email",
      "Wood",
      "Size",
      "Price",
      "Address",
    ];
    const csvData = allOrders.map((o) => [
      o.createdAt,
      o.productNumber,
      o.productName,
      o.productStyle,
      o.customerName,
      o.phone,
      o.email,
      o.wood,
      o.size,
      o.totalPrice,
      o.address,
    ]);
    const csvContent = [
      headers.join(","),
      ...csvData.map((r) => r.map((c) => '"' + c + '"').join(",")),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "orders_" + new Date().toISOString().split("T")[0] + ".csv";
    link.click();
  };

  const deleteOrder = async (orderId) => {
    if (window.confirm("Delete this order?")) {
      await deleteDoc(doc(db, "orders", orderId));

      // ✅ LogSentinel
      await sendLog("WARN", "catalogue-frontend", `Order deleted: ${orderId}`);

      setAllOrders((prev) => prev.filter((o) => o.id !== orderId));
    }
  };

  const deleteAllOrders = async () => {
    if (window.confirm("Delete ALL orders?")) {
      for (const order of allOrders) {
        await deleteDoc(doc(db, "orders", order.id));
      }
      setAllOrders([]);
    }
  };

  if (showPasswordPrompt) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 p-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
          <Lock className="w-20 h-20 text-orange-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Admin Access
          </h2>
          <input
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handlePasswordSubmit()}
            className="w-full border-3 border-gray-300 rounded-xl p-4 text-lg mb-4"
            placeholder="Enter Password"
            autoFocus
          />
          <div className="flex gap-3">
            <button
              onClick={handlePasswordSubmit}
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl font-bold"
            >
              Submit
            </button>
            <button
              onClick={() => setShowPasswordPrompt(false)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-3 rounded-xl font-bold"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 flex items-center justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <CheckCircle className="w-32 h-32 text-green-500 mx-auto mb-4 animate-bounce" />
          <h1 className="text-4xl font-bold text-green-700 mb-4">
            Order Submitted Successfully!
          </h1>
          <p className="text-2xl text-gray-700">We will contact you soon 🙏</p>
        </div>
      </div>
    );
  }

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <h1 className="text-3xl font-bold text-blue-800">Admin Panel</h1>
              <div className="flex gap-3">
                {allOrders.length > 0 && (
                  <>
                    <button
                      onClick={downloadCSV}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
                    >
                      <Download size={20} /> CSV
                    </button>
                    <button
                      onClick={deleteAllOrders}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
                    >
                      <Trash2 size={20} /> Delete All
                    </button>
                  </>
                )}
                <button
                  onClick={() => setIsAdmin(false)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
              <p className="text-2xl">Loading...</p>
            </div>
          ) : allOrders.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
              <p className="text-3xl font-bold">No Orders Yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 shadow-xl">
                <h2 className="text-2xl font-bold">
                  Total: {allOrders.length}
                </h2>
              </div>
              {allOrders.map((o) => (
                <div key={o.id} className="bg-white rounded-2xl p-6 shadow-xl">
                  <div className="flex justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-orange-800">
                        #{o.productNumber} - {o.productName}
                      </h3>
                      <p className="text-gray-600">Style: {o.productStyle}</p>
                    </div>
                    <button
                      onClick={() => deleteOrder(o.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <strong>Customer:</strong> {o.customerName}
                    </div>
                    <div>
                      <strong>Phone:</strong> {o.phone}
                    </div>
                    <div>
                      <strong>Email:</strong> {o.email}
                    </div>
                    <div>
                      <strong>Wood:</strong> {o.wood}
                    </div>
                    <div>
                      <strong>Size:</strong> {o.size}
                    </div>
                    <div>
                      <strong>Price:</strong> Rs.{o.totalPrice}
                    </div>
                    <div className="md:col-span-3">
                      <strong>Address:</strong> {o.address}
                    </div>
                    <div className="md:col-span-3 text-sm text-gray-500">
                      {o.createdAt}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentProduct) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 p-4 py-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setCurrentProduct(null)}
            className="mb-6 bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-xl font-bold"
          >
            Back
          </button>
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="relative h-96">
              <img
                src={currentProduct.image}
                alt={currentProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-2 rounded-full font-bold text-xl">
                #{currentProduct.number}
              </div>
              <div className="absolute top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-full font-bold text-2xl">
                {formData.totalPrice ? "Rs." + formData.totalPrice : "Select"}
              </div>
            </div>
            <div className="p-8">
              <h1 className="text-3xl font-bold text-orange-800 mb-2 text-center">
                {currentProduct.name}
              </h1>
              <p className="text-center text-gray-600 mb-8 text-lg">
                Style: {currentProduct.style}
              </p>

              <div className="mb-6 pb-6 border-b-4 border-orange-200">
                <label className="block text-2xl font-bold mb-4">
                  STEP 1: Wood Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {woodTypes.map((wood) => (
                    <label key={wood} className="cursor-pointer">
                      <input
                        type="radio"
                        name="wood"
                        checked={formData.wood === wood}
                        className="peer sr-only"
                        onChange={() => handleWoodChange(wood)}
                      />
                      <div className="border-4 border-gray-300 rounded-2xl p-5 text-center peer-checked:border-orange-600 peer-checked:bg-orange-200 hover:border-orange-400 hover:bg-orange-50 transition-all shadow-lg">
                        <div className="font-bold text-xl">{wood}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6 pb-6 border-b-4 border-orange-200">
                <label className="block text-2xl font-bold mb-4">
                  STEP 2: Size <span className="text-red-500">*</span>
                </label>
                {!formData.wood && (
                  <p className="text-red-600 font-semibold mb-3">
                    Select Wood first!
                  </p>
                )}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {sizes.map((size) => (
                    <label
                      key={size}
                      className={
                        "cursor-pointer " + (!formData.wood ? "opacity-50" : "")
                      }
                    >
                      <input
                        type="radio"
                        name="size"
                        checked={formData.size === size}
                        disabled={!formData.wood}
                        className="peer sr-only"
                        onChange={() => handleSizeChange(size)}
                      />
                      <div className="border-4 border-gray-300 rounded-2xl p-4 text-center peer-checked:border-orange-600 peer-checked:bg-orange-200 hover:border-orange-400 hover:bg-orange-50 transition-all shadow-lg">
                        <div className="font-bold text-lg">{size}</div>
                        {formData.wood && (
                          <div className="text-orange-600 font-bold text-xl">
                            Rs.{currentProduct.prices[formData.wood][size]}
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-orange-800 mb-6">
                  STEP 3: Your Details <span className="text-red-500">*</span>
                </h2>
                <div className="space-y-5">
                  <div className="relative">
                    <User
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-500"
                      size={24}
                    />
                    <input
                      type="text"
                      value={formData.customerName}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          customerName: e.target.value,
                        }))
                      }
                      className="w-full border-3 border-orange-300 rounded-2xl pl-14 pr-4 py-4 text-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-200 focus:outline-none bg-orange-50"
                      placeholder="Your Name *"
                    />
                  </div>
                  <div className="relative">
                    <Phone
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-500"
                      size={24}
                    />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="w-full border-3 border-orange-300 rounded-2xl pl-14 pr-4 py-4 text-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-200 focus:outline-none bg-orange-50"
                      placeholder="Phone *"
                    />
                  </div>
                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-500"
                      size={24}
                    />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, email: e.target.value }))
                      }
                      className="w-full border-3 border-orange-300 rounded-2xl pl-14 pr-4 py-4 text-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-200 focus:outline-none bg-orange-50"
                      placeholder="Email *"
                    />
                  </div>
                  <div className="relative">
                    <MapPin
                      className="absolute left-4 top-6 text-orange-500"
                      size={24}
                    />
                    <textarea
                      value={formData.address}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, address: e.target.value }))
                      }
                      className="w-full border-3 border-orange-300 rounded-2xl pl-14 pr-4 py-4 text-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-200 focus:outline-none bg-orange-50"
                      rows="3"
                      placeholder="Address *"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-5 rounded-2xl font-bold text-2xl hover:from-orange-600 hover:to-red-600 transition flex items-center justify-center gap-3 shadow-xl disabled:opacity-50"
              >
                <Send size={32} /> {loading ? "Submitting..." : "SUBMIT ORDER"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 p-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div
            className="inline-block mb-4 cursor-pointer hover:scale-110 transition"
            onClick={handleLogoClick}
          >
            <div className="w-32 h-32 mx-auto bg-black rounded-full flex items-center justify-center shadow-2xl border-4 border-orange-600">
              <svg viewBox="0 0 120 120" className="w-28 h-28">
                <polygon points="35,30 85,30 75,90 45,90" fill="white" />
                <polygon points="60,30 60,90 60,100" fill="#FF0000" />
                <circle cx="60" cy="105" r="5" fill="white" />
              </svg>
            </div>
          </div>
          <h1
            className="text-6xl md:text-7xl font-bold mb-3 bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 bg-clip-text text-transparent"
            style={{ fontFamily: "serif" }}
          >
            JAY JAGANNATH
          </h1>
          <p className="text-2xl text-gray-700 font-bold">
            Divine Jagannath Statues
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border-3 border-orange-200 hover:shadow-2xl transition cursor-pointer transform hover:scale-105"
              onClick={() => selectProduct(p)}
            >
              <div className="relative h-64">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-2 rounded-full font-bold">
                  #{p.number}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-bold text-xl">{p.name}</h3>
                  <p className="text-white/80 text-sm">{p.style}</p>
                </div>
              </div>
              <div className="p-4">
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-bold hover:from-orange-600 hover:to-red-600 transition">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-orange-800 mb-6 text-center">
            Contact Us
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <p>
                <strong>Business:</strong> shri Jagannath Handicrafts
              </p>
              <p>
                <strong>Owner:</strong>Bishnu Prasad Dash
              </p>
              <p>
                <strong>Phone:</strong> +91-7978381815
              </p>
              <p>
                <strong>Email:</strong>biswaranjanp272@gmail.com
              </p>
            </div>
            <div>
              <p>
                <strong>Address:</strong> Lokeswarpur
              </p>
              <p>khoradha, Odisha - 752056</p>
              <p>
                <strong>Hours:</strong> 9 AM - 8 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JagannathCatalog;
