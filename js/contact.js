const CONTACT_ENDPOINT_URL = 'https://script.google.com/macros/s/AKfycbxlodEjD6_LDwAtpC6YcpAXMXIrPId-xi1G9Lb38a33JW52IcX7QkXWaeOgzIo7sBl-Zw/exec';

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');

  if (!contactForm || !submitBtn) return;

  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const formData = {
      name: document.getElementById('userName').value.trim(),
      phone: document.getElementById('userPhone').value.trim(),
      inquiryType: document.getElementById('inquiryType').value,
      message: document.getElementById('userMessage').value.trim()
    };

    submitBtn.disabled = true;
    submitBtn.textContent = '문의 접수 중...';

    try {
      const response = await fetch(CONTACT_ENDPOINT_URL, {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      const result = await response.json();

      if (result.result === 'success') {
        alert('책임 입양 및 후원 상담 문의가 정상적으로 접수되었습니다. Google 시트에 기록되었으며 담당자 이메일로 알림이 발송되었습니다.');
        contactForm.reset();
      } else {
        throw new Error(result.message || '서버 처리 오류');
      }
    } catch (error) {
      console.error('문의 전송 오류:', error);
      alert('문의 전송 중 오류가 발생했습니다. 잠시 후 다시 시도하거나 전화(031-941-6355)로 연락해 주십시오.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '문의 접수하기';
    }
  });
});
