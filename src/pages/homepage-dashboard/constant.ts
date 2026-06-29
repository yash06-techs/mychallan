export const CHALLAN_INFO = [
    {
        id: 1,
        title: "Common Violations",
        desc: "Most frequent e-challans",
        info: ["Over-speeding", "Red light violation", "No helmet/seat belt", "Wrong parking"],
        styles: {
            direction: "left",
            transitionDelay: "",
            translateX: "-48px"
        },
        icon: 'AlertCircle',
        iconColor: "from-blue-500 to-blue-600"
    },
    {
        id: 2,
        title: "Payment Methods",
        desc: "Multiple ways to pay",
        info: ["UPI (Google Pay, PhonePe)", "Credit/Debit Cards", "Net Banking", "Digital Wallets"],
        styles: {
            direction: "right",
            transitionDelay: "100ms",
            translateX: "48px"
        },
        icon: "CreditCard",
        iconColor: "from-green-500 to-green-600"
    },
    {
        id: 3,
        title: "Benefits",
        desc: "Why pay online",
        info: ["24/7 online payment", "No need to visit RTO office", "Secure & encrypted transactions"],
        styles: {
            direction: "left",
            transitionDelay: "200ms",
            translateX: "-48px"
        },
        icon: "ShieldCheck",
        iconColor: "from-orange-500 to-orange-600"
    },
    {
        id: 4,
        title: "E-Challan Details",
        desc: "What's included",
        info: ["Vehicle number & owner details", "Violation type & location", "Date, time & camera evidence", "Fine amount & due date"],
        styles: {
            direction: "right",
            transitionDelay: "300ms",
            translateX: "48px"
        },
        icon: "FileText",
        iconColor: "from-red-500 to-red-600"
    }

]

export const CHALLAN_EFFICIENCY = [
    {
        id: 1,
        icon: "Clock",
        title: "2‑minute challan discovery",
        desc: "Enter your vehicle once and instantly see challans pulled from official sources, without visiting any portal manually.",
        styles:{
            transitionDelay:""
        }
    },
    {
        id: 2,
        icon: "FileText",
        title: "Auto‑organised challan history",
        desc: "See pending and paid challans in separate views, with clear statuses and details so you always know what's due.",
        styles:{
            transitionDelay:"150ms"
        }
    },
    {
        id: 3,
        icon: "Lock",
        title: "Bank‑grade security for payments",
        desc: "All challan payments are processed over encrypted connections so your card and UPI details stay protected.",
        styles:{
            transitionDelay:"300ms"
        }
    },

]

export const CHALLAN_STEPS = [
    {
        id:1,
        step:1,
        title:"Enter vehicle number",
        desc:"Type your vehicle registration into the search box and select Search challans to see everything linked to your vehicle.",
        icon:"Car"
    },
      {
        id:2,
        step:2,
        title:"Verify with OTP",
        desc:"We send a one‑time password to your registered mobile number. Enter it once to securely confirm that these challans belong to you.",
        icon:"Smartphone"
    },
      {
        id:3,
        step:3,
        title:"Review & settle challans",
        desc:"Review all pending challans in one list, choose what you want to resolve, and complete payment securely using your preferred method.",
        icon:"CreditCard"
    },
]