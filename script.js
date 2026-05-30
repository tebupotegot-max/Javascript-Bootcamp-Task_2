function checkGrade()
{
  const nameInput = document.getElementById("studentName");
  const markInput = document.getElementById("studentMark");
  const resultBox = document.getElementById("resultBox");
  const studentList = document.getElementById("studentList");

  const name = nameInput.value;
  const mark = parseInt(markInput.value);

  if (name === "")
  {
    resultBox.className = "fail";
    resultBox.textContent = "Please enter a student name.";
    return;
  }

  if (isNaN(mark) || mark < 0 || mark > 100)
  {
    resultBox.className = "fail";
    resultBox.textContent = "Please enter a valid mark between 0 and 100.";
    return;
  }

  let grade;
  let status;

  if (mark >= 80 && mark <= 100)
  {
    status = "PASS";
    grade = "Distinction";
  }
  else if (mark >= 65 && mark <= 79)
  {
    status = "PASS";
    grade = "Merit";
  }
  else if (mark >= 50 && mark <= 64)
  {
    status = "PASS";
    grade = "Pass";
  }
  else
  {
    status = "FAIL";
    grade = "Fail";
  }

  if (status === "PASS")
  {
    resultBox.className = "pass";
  }
  else
  {
    resultBox.className = "fail";
  }

  resultBox.textContent = `${name} got ${mark}% — ${status} (${grade})`;

  const emptyMsg = document.getElementById("emptyMsg");
  if (emptyMsg)
  {
    emptyMsg.remove();
  }

  const listItem = document.createElement("li");
  listItem.className = status === "PASS" ? "list-pass" : "list-fail";
  listItem.innerHTML = `${name} — ${mark}% — ${status} (${grade})`;
  studentList.appendChild(listItem);

  nameInput.value = "";
  markInput.value = "";
}
