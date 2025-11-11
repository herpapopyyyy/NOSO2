const febHolidays = [
    "ازيك يا حبيبي,",
    "اول حاجه حاجه انا بحبك❤️",
    "انت حياتي وعمري والهوا اللي بتنفسه",
    "والسول ميت بتاعتي",
    "واكيد (بيقولها ب أمل)...",
    "مراتي المستقبليه🤭",
    "انا دايما هبقى موجود عشانك",
    "مهما الدنيا بعدتنا عن بعض🥰",
    "انت الطف واعسل واظرف واطيب واحن وابرئ واجمل واحلى,",
    "مخلوق خلقه ربنا.",
    "لو هوصفك في كلمه واحده فا انت perfect.😍",
    "انا اسعد واحظ راجل في الدنيا بيكي🥰",
    "انا بحمد ربنا كتير اوي اوي اوي اوي اني قابلتك❤️",
    "انا هعمل اي حاجه في الدنيا عشان اسعدك🥺",
    "انت اهم حد في حياتي🥰",
    "مش عايز اخسرك",
    "ومش عايز حد غيرك",
    "عشان مفيش حد احسن منك, مفيش حد اساسا انت خليتي في عيني مفيش❤️",
    "انت ستهم يا عيوني وستي انت حبيبة عمري وايامي!!",
    "حسيني, حبيني, خليكي",
    "الوقت بيعدي هوا, بقالنا سنه صحاب, انبسطت بكل لحظه فيهم",
    "كان فيها حاجات وحشه و خناقات ساعات,",
    "بس عديناهم الحمد لله واللي لسه معدنهوش هنعديه وانا بتعلم عشان ابقى احسن عشانك",
    "انا اسف على كل حاجه غبيه ووحشه عملتها",
    "انت حبيبتي وهوايا اللي بتنفسه,",
    "طول ما انا بره لوحدي",
    "كوبليه الست في دماغي",
    "بخاف عليك وبخاف تنساني❤️",
    "الشوق غالبني من زمان كده كده وبيغلبني بصراحه بس مبسوط والله وبخاف تنسيني اوي يا نانسي اوي بترعب",
    "انت حب حياتي,",
    "انا بحبك اوي, هقوم اصلي وادعيلك يا حبيبي❤️"
  ];
  const ulEl = document.querySelector("ul");
  const d = new Date();
  let daynumber = d.getMonth() == 1 ? d.getDate() - 1 : 0;
  let activeIndex = daynumber;
  const rotate = -360 / febHolidays.length;
  init();
  function init() {
    febHolidays.forEach((holiday, idx) => {
      const liEl = document.createElement("li");
      liEl.style.setProperty("--day_idx", idx);
      liEl.innerHTML = `<time datetime="2022-02-${idx + 1}">${
        idx + 1
      }</time><span>${holiday}</span>`;
      ulEl.append(liEl);
    });
    ulEl.style.setProperty("--rotateDegrees", rotate);
    adjustDay(0);
  }
  function adjustDay(nr) {
    daynumber += nr;
    ulEl.style.setProperty("--currentDay", daynumber);
    const activeEl = document.querySelector("li.active");
    if (activeEl) activeEl.classList.remove("active");
    activeIndex = (activeIndex + nr + febHolidays.length) % febHolidays.length;
    const newActiveEl = document.querySelector(
      `li:nth-child(${activeIndex + 1})`
    );
    document.body.style.backgroundColor = window.getComputedStyle(
      newActiveEl
    ).backgroundColor;
    newActiveEl.classList.add("active");
  }
  window.addEventListener("keydown", (e) => {
    switch (e.key) {
      case "ArrowUp":
        adjustDay(-1);
        break;
      case "ArrowDown":
        adjustDay(1);
        break;
      default:
        return;
    }
  });
  