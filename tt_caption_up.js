// স্ক্রিনে একটা পপআপ বক্স তৈরি করা
const modal = document.createElement('div');
modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);z-index:999999;display:flex;justify-content:center;align-items:center;flex-direction:column;';

const title = document.createElement('h2');
title.innerText = 'fabiSHORTS - ক্যাপশন ফাইল আপলোড করো';
title.style.color = '#fff';
title.style.marginBottom = '15px';
title.style.fontFamily = 'sans-serif';

// টেক্সটবক্সের বদলে ফাইল আপলোড ইনপুট
const fileInput = document.createElement('input');
fileInput.type = 'file';
fileInput.accept = '.txt'; // শুধু টেক্সট ফাইল নেবে
fileInput.style.cssText = 'padding:15px; font-size:16px; background:#fff; border-radius:8px; cursor:pointer; width: 50%; text-align: center;';

const btnGroup = document.createElement('div');
btnGroup.style.cssText = 'margin-top:20px;display:flex;gap:15px;';

const updateBtn = document.createElement('button');
updateBtn.innerText = '✅ ফাইল থেকে আপডেট করো';
updateBtn.style.cssText = 'padding:12px 25px;font-size:16px;background:#4CAF50;color:white;border:none;border-radius:5px;cursor:pointer;font-weight:bold;';

const closeBtn = document.createElement('button');
closeBtn.innerText = '❌ বাতিল';
closeBtn.style.cssText = 'padding:12px 25px;font-size:16px;background:#f44336;color:white;border:none;border-radius:5px;cursor:pointer;font-weight:bold;';

btnGroup.appendChild(closeBtn);
btnGroup.appendChild(updateBtn);

modal.appendChild(title);
modal.appendChild(fileInput); // ফাইল ইনপুট বক্সে যোগ করা হলো
modal.appendChild(btnGroup);
document.body.appendChild(modal);

// বাতিল বাটনের কাজ
closeBtn.onclick = () => document.body.removeChild(modal);

// আপডেট বাটনের কাজ
updateBtn.onclick = () => {
    // চেক করা হচ্ছে কোনো ফাইল সিলেক্ট করেছে কি না
    const file = fileInput.files[0];
    if (!file) {
        alert('আরে দোস্ত, কোনো ফাইল তো সিলেক্ট করিস নাই! আগে fabiSHORTS_captions.txt ফাইলটা দে।');
        return;
    }

    // ফাইল পড়ার জন্য FileReader
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const text = e.target.result;
        
        // ফাইল থেকে লাইনগুলো নেওয়া (ফাঁকা লাইন বাদ দিয়ে)
        const lines = text.split('\n').map(line => line.trim()).filter(line => line !== '');
        const captionElements = document.querySelectorAll('.CaptionClip__Input');

        if(lines.length === 0) {
            alert('তোর ফাইলে তো কোনো লেখাই নাই দোস্ত! ফাঁকা ফাইল দিছিস।');
            return;
        }

        let updatedCount = 0;
        
        // আগের ক্যাপশনগুলোতে সিরিয়াল অনুযায়ী নতুন বাংলা লাইন বসানো
        captionElements.forEach((element, index) => {
            if(index < lines.length) {
                element.textContent = lines[index]; // টেক্সট রিপ্লেস
                
                // ভিডিও এডিটর যেন বুঝতে পারে লেখা চেঞ্জ হয়েছে (React/Vue এর জন্য)
                element.dispatchEvent(new Event('input', { bubbles: true })); 
                element.dispatchEvent(new Event('change', { bubbles: true }));
                
                updatedCount++;
            }
        });

        alert(`সেই কাজ! মোট ${updatedCount} টা ক্যাপশন ফাইল থেকে সফলভাবে আপডেট হয়েছে! 🔥`);
        document.body.removeChild(modal);
    };

    // টেক্সট হিসেবে ফাইলটা পড়া শুরু করা
    reader.readAsText(file);
};