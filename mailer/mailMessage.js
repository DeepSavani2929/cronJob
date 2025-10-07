const generateCourseEmail = (course) => {
  return `
  <div style="background-color:#f4f4f4; padding:20px;">
    <!-- Main Container -->
    <div style="max-width:650px; margin:auto; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 6px 20px rgba(0,0,0,0.1);">


      <img src="cid:courseimg" alt="${course.courseTitle}" style="width:100%; height:auto; display:block; border-bottom:1px solid #eee;">

      <!-- Course Content -->
      <div style="padding:25px;">
        <h2 style="font-size:24px; color:#222; margin-top:0; margin-bottom:15px;">${course.courseTitle}</h2>
        <p style="font-size:16px; color:#555; line-height:1.6; margin-bottom:20px;">
          ${course.courseDescription}
        </p>

 
        <a href="#" style="
          display:inline-block;
          padding:14px 28px;
          background: linear-gradient(90deg, #ff7e5f, #feb47b);
          color:#fff;
          font-size:16px;
          font-weight:bold;
          text-decoration:none;
          border-radius:8px;
          box-shadow:0 4px 10px rgba(0,0,0,0.15);
          transition: transform 0.2s, background 0.3s;
        " 
        onmouseover="this.style.transform='scale(1.05)'; this.style.background='linear-gradient(90deg,#feb47b,#ff7e5f)'" 
        onmouseout="this.style.transform='scale(1)'; this.style.background='linear-gradient(90deg,#ff7e5f,#feb47b)'">
          Enroll Now
        </a>
      </div>

      <!-- Footer -->
      <div style="background-color:#f4f4f4; padding:15px; text-align:center; font-size:12px; color:#777;">
        You are receiving this email because you subscribed to our courses. <br>
        If you do not wish to receive these emails, you can unsubscribe at any time.
      </div>

    </div>
  </div>
  `;
};

module.exports = generateCourseEmail;
