// পেজ থেকে ক্যাপশনের এলিমেন্টগুলো খুঁজে বের করা
const captionElements = document.querySelectorAll('.CaptionClip__Input');

// সব লেখা একসাথে করার জন্য একটা ভেরিয়েবল
let captionsText = "";

// লুপ চালিয়ে প্রত্যেকটা লেখা ভেরিয়েবলে লাইন-বাই-লাইন যোগ করা
captionElements.forEach((element) => {
    let text = element.innerText.trim();
    if (text) {
        captionsText += text + "\n";
    }
});

// লেখা পাওয়া গেলে টেক্সট ফাইল বানিয়ে অটোমেটিক ডাউনলোড করা
if (captionsText === "") {
    console.warn("কোনো ক্যাপশন পাওয়া যায়নি! পেজটা ঠিকমতো লোড হয়েছে কিনা বা এলিমেন্টগুলো স্ক্রিনে আছে কিনা চেক কর।");
} else {
    // ফাইল তৈরি করার লজিক
    const blob = new Blob([captionsText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    
    a.href = url;
    a.download = "fabiSHORTS_captions.txt"; // এই নামে ফাইলটা ডাউনলোড হবে
    
    document.body.appendChild(a);
    a.click(); // অটোমেটিক ক্লিক করে ডাউনলোড শুরু করা
    
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log("✅ দোস্ত, ক্যাপশনগুলো টেক্সট ফাইলে সেভ হয়ে গেছে!");
}