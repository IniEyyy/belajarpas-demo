(function () {
  "use strict";

  var STYLE_ORDER = ["visual", "auditori", "kinestetik"];

  var STYLES = {
    visual: {
      name: "Visual",
      tagline: "Kamu lebih mudah paham lewat gambar.",
      desc: "Diagram, warna, dan tata letak membantu otakmu menyimpan informasi. Catatan yang rapi dan terstruktur biasanya lebih gampang kamu ingat daripada tumpukan teks.",
      tips: [
        "Ubah catatan linear jadi mind map atau diagram bercabang. Pakai warna berbeda untuk tiap topik.",
        "Tandai kata kunci dengan stabilo. Jangan warnai satu paragraf penuh.",
        "Tonton video penjelasan, lalu gambar ulang alurnya dari ingatan tanpa melihat catatan.",
        "Belajar di meja yang tampilannya rapi. Barang yang menumpuk gampang memecah fokusmu."
      ]
    },
    auditori: {
      name: "Auditori",
      tagline: "Kamu lebih mudah paham lewat suara dan cerita.",
      desc: "Kamu menyerap materi dengan baik saat mendengarnya, mengucapkannya, atau mendiskusikannya. Belajar dalam keheningan total justru sering terasa berat untukmu.",
      tips: [
        "Baca materi dengan suara keras, atau rekam suaramu sendiri lalu dengarkan ulang saat di perjalanan.",
        "Jelaskan materi ke teman atau ke diri sendiri di depan cermin. Makin sering diucapkan, makin nempel.",
        "Cari penjelasan dalam bentuk podcast, video bersuara, atau diskusi kelompok kecil.",
        "Ubah rumus atau istilah sulit jadi lagu, pantun, atau jembatan keledai."
      ]
    },
    kinestetik: {
      name: "Kinestetik",
      tagline: "Kamu lebih mudah paham lewat praktik dan gerakan.",
      desc: "Kamu cepat paham saat langsung mencoba dan mengerjakan sesuatu dengan tangan sendiri. Duduk diam membaca teori dalam waktu lama justru cepat membuatmu bosan.",
      tips: [
        "Kerjakan satu contoh soal dulu sebelum membaca teori lengkapnya. Rasa penasaran membuat teori lebih mudah masuk.",
        "Belajar sambil bergerak ringan, misalnya berjalan kecil sambil menghafal atau menulis di papan tulis kecil.",
        "Tulis ulang ringkasan di kartu kertas. Menulis dengan tangan membantu ingatanmu bekerja.",
        "Pakai jeda aktif: belajar 25 menit, lalu berdiri dan regangkan badan 5 menit sebelum lanjut."
      ]
    }
  };

  var QUESTIONS = [
    {
      text: "Saat guru atau dosen menjelaskan materi baru, kamu paling gampang paham kalau...",
      options: [
        { style: "visual", text: "Ada diagram, peta konsep, atau slide bergambar." },
        { style: "auditori", text: "Mendengarkan penjelasan dengan suara jelas, lalu mengulangnya sendiri." },
        { style: "kinestetik", text: "Langsung mencoba contoh soal atau praktik." }
      ]
    },
    {
      text: "Sebelum ujian, cara belajarmu yang paling sering adalah...",
      options: [
        { style: "auditori", text: "Membaca dengan suara keras, merekam diri sendiri, atau diskusi kelompok." },
        { style: "kinestetik", text: "Berjalan-jalan sambil menghafal atau menulis ulang berkali-kali di kertas." },
        { style: "visual", text: "Membaca ulang catatan sambil menandai warna dan membuat mind map." }
      ]
    },
    {
      text: "Kamu ingat lokasi sebuah tempat baru setelah...",
      options: [
        { style: "kinestetik", text: "Pernah langsung berjalan atau berkendara ke sana." },
        { style: "visual", text: "Melihat peta atau petunjuk arah bergambar." },
        { style: "auditori", text: "Mendengar nama jalan dan petunjuk dari orang lain." }
      ]
    },
    {
      text: "Waktu mengerjakan tugas kelompok, kamu paling nyaman...",
      options: [
        { style: "visual", text: "Membuat slide, infografis, atau merapikan tampilan." },
        { style: "kinestetik", text: "Menyiapkan alat, properti, atau mengerjakan bagian praktik." },
        { style: "auditori", text: "Presentasi dan menjelaskan ide secara lisan." }
      ]
    },
    {
      text: "Kalau lupa rumus, kamu biasanya berhasil mengingatnya lagi dengan cara...",
      options: [
        { style: "auditori", text: "Mengingat suara penjelasan atau lagu pengingatnya." },
        { style: "visual", text: "Membayangkan bentuk tulisan rumus itu di halaman buku." },
        { style: "kinestetik", text: "Mengerjakan satu soal dari nol sampai rumusnya muncul sendiri." }
      ]
    },
    {
      text: "Kamu paling cepat bosan kalau...",
      options: [
        { style: "kinestetik", text: "Harus duduk diam mendengarkan terlalu lama." },
        { style: "auditori", text: "Belajar harus hening tanpa suara apa pun." },
        { style: "visual", text: "Penjelasan hanya berupa teks panjang tanpa gambar." }
      ]
    },
    {
      text: "Saat memilih jurusan atau mata kuliah baru, kamu lebih tertarik pada materi yang...",
      options: [
        { style: "visual", text: "Banyak bagan, denah, warna, atau gambar." },
        { style: "kinestetik", text: "Banyak praktikum, proyek, atau kegiatan lapangan." },
        { style: "auditori", text: "Banyak diskusi, debat, dan cerita." }
      ]
    },
    {
      text: "Waktu memberi tahu teman cara mengerjakan sesuatu, kamu biasanya...",
      options: [
        { style: "auditori", text: "Menjelaskannya sambil berbicara panjang lebar." },
        { style: "visual", text: "Menggambar langkah-langkahnya." },
        { style: "kinestetik", text: "Langsung memegang alat dan mempraktikkannya bersama." }
      ]
    }
  ];

  var screens = {
    intro: document.getElementById("screen-intro"),
    question: document.getElementById("screen-question"),
    gate: document.getElementById("screen-gate"),
    result: document.getElementById("screen-result")
  };

  var meta = document.getElementById("quiz-meta");
  var metaNow = document.getElementById("meta-now");
  var progress = document.getElementById("quiz-progress");
  var progressCover = document.getElementById("progress-cover");

  var questionEyebrow = document.getElementById("question-eyebrow");
  var questionText = document.getElementById("question-text");
  var optionsBox = document.getElementById("options");
  var btnBack = document.getElementById("btn-back");

  var gateForm = document.getElementById("gate-form");
  var inputName = document.getElementById("input-name");
  var inputEmail = document.getElementById("input-email");
  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var btnGateBack = document.getElementById("btn-gate-back");

  var resultBox = screens.result;
  var resultHello = document.getElementById("result-hello");
  var resultHero = document.getElementById("result-hero");
  var resultStyle = document.getElementById("result-style");
  var resultTagline = document.getElementById("result-tagline");
  var resultDesc = document.getElementById("result-desc");
  var tieNote = document.getElementById("tie-note");
  var scoresBox = document.getElementById("scores");
  var tipsList = document.getElementById("tips");

  var state = {
    index: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    name: "",
    email: "",
    locked: false
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function track(name, params) {
    if (typeof window.trackEvent === "function") {
      window.trackEvent(name, params);
    }
  }

  function showScreen(name, progressPercent) {
    Object.keys(screens).forEach(function (key) {
      screens[key].hidden = key !== name;
    });

    var inQuiz = name === "question" || name === "gate";
    meta.hidden = !inQuiz;
    progress.hidden = !inQuiz;

    if (inQuiz) {
      progressCover.style.setProperty("--p", progressPercent + "%");
      metaNow.textContent = name === "gate" ? String(QUESTIONS.length) : String(state.index + 1);
    }
  }

  function renderIntro() {
    showScreen("intro");
    scrollTop();
  }

  function renderQuestion() {
    var question = QUESTIONS[state.index];
    var selected = state.answers[state.index];

    questionEyebrow.textContent = "Soal " + (state.index + 1) + " dari " + QUESTIONS.length;
    questionText.textContent = question.text;
    btnBack.hidden = state.index === 0;

    optionsBox.textContent = "";
    question.options.forEach(function (option, optionIndex) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.dataset.style = option.style;

      var key = document.createElement("span");
      key.className = "option-key";
      key.textContent = "ABC".charAt(optionIndex);
      key.setAttribute("aria-hidden", "true");

      var label = document.createElement("span");
      label.className = "option-text";
      label.textContent = option.text;

      var arrow = document.createElement("span");
      arrow.className = "option-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";

      button.appendChild(key);
      button.appendChild(label);
      button.appendChild(arrow);

      if (selected === option.style) {
        button.classList.add("is-selected");
        button.setAttribute("aria-pressed", "true");
      } else {
        button.setAttribute("aria-pressed", "false");
        if (selected) {
          button.classList.add("is-dimmed");
        }
      }

      button.addEventListener("click", function () {
        chooseOption(option.style, button);
      });

      optionsBox.appendChild(button);
    });

    showScreen("question", (state.index / QUESTIONS.length) * 100);
    scrollTop();
  }

  function chooseOption(style, clickedButton) {
    if (state.locked) {
      return;
    }
    state.locked = true;
    state.answers[state.index] = style;

    Array.prototype.forEach.call(optionsBox.children, function (child) {
      var isClicked = child === clickedButton;
      child.classList.toggle("is-selected", isClicked);
      child.classList.toggle("is-dimmed", !isClicked);
      child.setAttribute("aria-pressed", isClicked ? "true" : "false");
      child.disabled = true;
    });

    window.setTimeout(function () {
      state.locked = false;
      if (state.index < QUESTIONS.length - 1) {
        state.index += 1;
        renderQuestion();
      } else {
        renderGate();
      }
    }, 220);
  }

  function goBack() {
    if (state.locked || state.index === 0) {
      return;
    }
    state.index -= 1;
    renderQuestion();
  }

  function clearError(input, errorBox) {
    input.removeAttribute("aria-invalid");
    errorBox.textContent = "";
    errorBox.classList.remove("is-visible");
  }

  function setError(input, errorBox, message) {
    input.setAttribute("aria-invalid", "true");
    errorBox.textContent = message;
    errorBox.classList.add("is-visible");
  }

  function validateName() {
    var value = inputName.value.trim();
    if (!value) {
      setError(inputName, nameError, "Nama belum diisi.");
      return false;
    }
    if (value.length < 2) {
      setError(inputName, nameError, "Nama minimal 2 huruf.");
      return false;
    }
    clearError(inputName, nameError);
    return true;
  }

  function validateEmail() {
    var value = inputEmail.value.trim();
    if (!value) {
      setError(inputEmail, emailError, "Email belum diisi.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError(inputEmail, emailError, "Format email belum benar. Contoh: nama@email.com");
      return false;
    }
    clearError(inputEmail, emailError);
    return true;
  }

  function renderGate() {
    showScreen("gate", 100);
    scrollTop();
    window.setTimeout(function () {
      inputName.focus();
    }, 60);
  }

  function computeResult() {
    var scores = { visual: 0, auditori: 0, kinestetik: 0 };
    state.answers.forEach(function (style) {
      if (style && Object.prototype.hasOwnProperty.call(scores, style)) {
        scores[style] += 1;
      }
    });

    var maxScore = Math.max(scores.visual, scores.auditori, scores.kinestetik);
    var tied = STYLE_ORDER.filter(function (key) {
      return scores[key] === maxScore;
    });
    var dominant = tied[0];

    return { scores: scores, dominant: dominant, tied: tied };
  }

  function renderResult(result) {
    var info = STYLES[result.dominant];

    resultBox.className = "screen result is-" + result.dominant;
    resultHero.className = "result-hero is-" + result.dominant;

    resultHello.textContent = "Halo, " + state.name + " · Ini hasil kuis kamu";
    resultStyle.textContent = info.name;
    resultTagline.textContent = info.tagline;
    resultDesc.textContent = info.desc;

    if (result.tied.length > 1) {
      var others = result.tied.slice(1).map(function (key) {
        return STYLES[key].name;
      });
      var otherText = others.length === 1 ? others[0] : others.slice(0, -1).join(", ") + ", dan " + others[others.length - 1];
      tieNote.textContent =
        "Skormu seimbang antara " + info.name + " dan " + otherText + ". Hasil ini menampilkan " + info.name +
        " sebagai gaya utama, tapi tips " + otherText + " juga cocok buatmu.";
      tieNote.hidden = false;
    } else {
      tieNote.hidden = true;
      tieNote.textContent = "";
    }

    scoresBox.textContent = "";
    STYLE_ORDER.forEach(function (key) {
      var score = result.scores[key];
      var row = document.createElement("div");
      row.className = "score-row is-" + key;

      var label = document.createElement("span");
      label.textContent = STYLES[key].name;

      var trackEl = document.createElement("span");
      trackEl.className = "score-track";
      var fill = document.createElement("span");
      fill.className = "score-fill";
      fill.style.width = Math.round((score / QUESTIONS.length) * 100) + "%";
      trackEl.appendChild(fill);

      var count = document.createElement("span");
      count.className = "score-count";
      count.textContent = score + "/" + QUESTIONS.length;

      row.appendChild(label);
      row.appendChild(trackEl);
      row.appendChild(count);
      scoresBox.appendChild(row);
    });

    tipsList.textContent = "";
    info.tips.forEach(function (tip) {
      var item = document.createElement("li");
      item.textContent = tip;
      tipsList.appendChild(item);
    });

    showScreen("result");
    scrollTop();
  }

  function startQuiz() {
    track("ViewContent", { content_name: "Kuis Gaya Belajar", content_category: "quiz" });
    state.index = 0;
    renderQuestion();
  }

  function submitGate(event) {
    event.preventDefault();
    var nameOk = validateName();
    var emailOk = validateEmail();

    if (!nameOk) {
      inputName.focus();
      return;
    }
    if (!emailOk) {
      inputEmail.focus();
      return;
    }

    state.name = inputName.value.trim();
    state.email = inputEmail.value.trim();

    var result = computeResult();
    renderResult(result);
    track("Lead", { content_name: "Kuis Gaya Belajar", form_location: "gate_before_result" });
    track("QuizCompleted", { style: result.dominant, score: result.scores[result.dominant] });
  }

  function restart() {
    state.index = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.name = "";
    state.email = "";
    state.locked = false;
    gateForm.reset();
    clearError(inputName, nameError);
    clearError(inputEmail, emailError);
    resultBox.className = "screen result";
    renderIntro();
  }

  document.getElementById("btn-start").addEventListener("click", startQuiz);
  btnBack.addEventListener("click", goBack);
  btnGateBack.addEventListener("click", function () {
    if (state.locked) {
      return;
    }
    state.index = QUESTIONS.length - 1;
    renderQuestion();
  });
  gateForm.addEventListener("submit", submitGate);
  inputName.addEventListener("input", function () {
    if (inputName.getAttribute("aria-invalid") === "true") {
      validateName();
    }
  });
  inputEmail.addEventListener("input", function () {
    if (inputEmail.getAttribute("aria-invalid") === "true") {
      validateEmail();
    }
  });
  document.getElementById("btn-restart").addEventListener("click", restart);

  document.getElementById("meta-total").textContent = String(QUESTIONS.length);
  showScreen("intro");
})();
