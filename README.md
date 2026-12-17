Ex-09- Event Registration using Figma

AIM:

To design, develop and deploy a web application for event registration using the Figma UI tool.

UI DESIGN TOOL:
Figma

DESIGN STEPS:

Step 1:
Use frames to represent screens or sections.

Step 2:
Add column grids for consistent spacing and alignment.

Step 3:
Insert shapes, text, buttons, and icons.

Step 4:
Use Auto Layout for flexible, responsive design.

Step 5:
Define color, text, and effect styles globally for consistency.

Step 6:
Name layers logically and group related elements.

Step 6:
Link frames to show navigation or interactions.

Step 7:
Select the specific frame while generating code using the Anima plugin.

CODE:
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Event Registration</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Segoe UI", sans-serif; background: #eef0fb; color: #1e1b4b; }
  header { background: #3730a3; color: #fff; text-align: center; padding: 32px 16px; }
  form { max-width: 440px; margin: 24px auto; padding: 24px; background: #fff; border-radius: 12px; display: grid; gap: 14px; }
  label { display: grid; gap: 4px; font-weight: 600; }
  input, select, button { font: inherit; padding: 10px; border: 1px solid #a5b4fc; border-radius: 8px; }
  button { background: #3730a3; color: #fff; cursor: pointer; }
  #message { text-align: center; margin: 0; }
</style>
</head>
<body>
<header><h1>Tech Fest 2027</h1><p>Register for your event</p></header>
<form id="form">
  <label>Full name <input name="name" required maxlength="80"></label>
  <label>Email <input name="email" type="email" required maxlength="120"></label>
  <label>Phone (10 digits) <input name="phone" type="tel" pattern="[0-9]{10}" required></label>
  <label>College <input name="college" required maxlength="120"></label>
  <label>Event
    <select name="event" required>
      <option value="">Choose an event</option>
      <option>Coding Contest</option><option>Web Design</option><option>Paper Presentation</option><option>Quiz</option>
    </select>
  </label>
  <button>Register</button>
  <p id="message" role="status"></p>
</form>
<script>
  const form = document.getElementById('form');
  const message = document.getElementById('message');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const res = await fetch('/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await res.json();
      message.textContent = data.message;
      if (res.ok) form.reset();
    } catch {
      message.textContent = 'Could not reach the server. Please try again.';
    }
  });
</script>
</body>
</html>

OUTPUT:
<img width="1897" height="927" alt="Screenshot 2026-12-17 185732" src="https://github.com/user-attachments/assets/004bd937-46e3-4e8f-a34d-40fb68dabdcd" />

RESULT:

The program to design, develop, and deploy a web application for event registration using the Figma UI tool is completed successfully.
