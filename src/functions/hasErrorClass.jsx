export const hasErrorClass = (div) => {
  const inputsDiv = document.getElementById(div);
  const inputs = inputsDiv.querySelectorAll("input");

  let hasClass = false;

  inputs.forEach((input) => {
    if (input.classList.contains("errorClass")) hasClass = true;
  });

  return hasClass;
};
