const CONTACT_ENDPOINT_URL =
  "https://script.google.com/macros/s/AKfycbxlodEjD6_LDwAtpC6YcpAXMXIrPId-xi1G9Lb38a33JW52IcX7QkXWaeOgzIo7sBl-Zw/exec";

// 기존 설정된 EmailJS 계정 정보
const EMAILJS_PUBLIC_KEY = "MlPvie1awE0ODpz5O";
const EMAILJS_SERVICE_ID = "service_zquinco";
const EMAILJS_TEMPLATE_ID = "template_g5q2ttn";

document.addEventListener("DOMContentLoaded", () => {
  if (typeof emailjs !== "undefined") {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");

  if (!contactForm || !submitBtn) return;

  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("userName").value.trim();
    const phone = document.getElementById("userPhone").value.trim();
    const inquiryType = document.getElementById("inquiryType").value;
    const message = document.getElementById("userMessage").value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = "메일 전송 중...";

    // EmailJS 템플릿 변수 매핑
    const templateParams = {
      from_name: name,
      user_name: name,
      contact: phone,
      user_email: phone,
      inquiry_type: inquiryType,
      subject: `[함께걷개] ${inquiryType} 문의 (${name})`,
      message: `[문의유형: ${inquiryType}]\n[연락처/이메일: ${phone}]\n\n${message}`,
    };

    try {
      // 1. 본인 Gmail로 즉시 메일 발송 (EmailJS)
      if (typeof emailjs !== "undefined") {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
        );
      }

      // 2. Google 스프레드시트 백업 저장 (비동기 병행)
      fetch(CONTACT_ENDPOINT_URL, {
        method: "POST",
        body: JSON.stringify({ name, phone, inquiryType, message }),
      }).catch((err) => console.warn("시트 백업 참고:", err));

      alert(
        "책임 입양 및 후원 상담 문의가 정상적으로 접수되었습니다. 담당자 메일로 전달되었으며 확인 후 연락드리겠습니다.",
      );
      contactForm.reset();
    } catch (error) {
      console.error("메일 전송 오류:", error);
      alert(
        "메일 전송 중 오류가 발생했습니다. 잠시 후 다시 시도하거나 전화(031-941-6355)로 연락해 주십시오.",
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "문의 접수하기";
    }
  });
});
