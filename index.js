async function sayHello() {
  let [tab] = await chrome.tabs.query({ active: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      if (window.colorIndex === undefined) window.colorIndex = 0;

      const colors = ["#000000", "#8f2e2e", "#ffffff"];
      document.body.style.backgroundColor = colors[window.colorIndex];
      window.colorIndex = (window.colorIndex + 1) % colors.length;
    },
  });
}
document.getElementById("btn").addEventListener(`click`, sayHello);
