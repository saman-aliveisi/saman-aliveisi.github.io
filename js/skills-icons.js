(function () {
  var BASE = (function () {
    var scripts = document.getElementsByTagName("script");
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].src || "";
      if (src.indexOf("skills-icons.js") !== -1) {
        return src.replace(/js\/skills-icons\.js.*$/, "img/skills/");
      }
    }
    return "img/skills/";
  })();

  var MAP = {
    html: "html.png",
    css: "css.png",
    "java script": "javascript.png",
    javascript: "javascript.png",
    "type script": "typescript.png",
    typescript: "typescript.png",
    jquery: "jquery.svg",
    reactjs: "react.png",
    react: "react.png",
    nextjs: "nextjs.svg",
    vuejs: "vue.png",
    vue: "vue.png",
    nuxtjs: "nuxt.svg",
    nuxt: "nuxt.svg",
    "node js": "nodejs.png",
    nodejs: "nodejs.png",
    nestjs: "nestjs.png",
    typeorm: "typeorm.png",
    tailwind: "tailwind.png",
    bootstrap: "bootstrap.png",
    php: "php.png",
    laravel: "laravel.png",
    "socket io": "socketio.svg",
    socketio: "socketio.svg",
    mysql: "mysql.png",
    postgresql: "postgresql.png",
    mongodb: "mongodb.png",
    wordpress: "wordpress.png",
    flutter: "flutter.svg",
    b4a: "b4a.png",
    ionic: "ionic.png",
    cordova: "cordova.svg",
    kotlin: "kotlin.png",
    java: "java.png",
    sqlite: "sqlite.svg",
    "c#": "csharp.png",
    "c++": "cplusplus.png",
    "sql server": "sqlserver.png",
    python: "python.png",
    moho: "moho.png",
    photoshop: "photoshop.png",
    illustrator: "illustrator.png",
    "adobe ae": "aftereffects.png",
    unity: "unity.png",
    "linux kali": "kali.png",
    kali: "kali.png",
    "win server": "winserver.png",
    winserver: "winserver.png",
    ns2: "ns2.png",
    sumo: "sumo.png",
    move: "move.png",
    english: "english.png"
  };

  function normalize(text) {
    return (text || "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function inject() {
    var titles = document.querySelectorAll(".skill-dots .title");
    for (var i = 0; i < titles.length; i++) {
      var title = titles[i];
      if (title.querySelector(".skill-icon")) continue;
      var label = normalize(title.textContent);
      var file = MAP[label];
      if (!file) continue;
      var img = document.createElement("img");
      img.className = "skill-icon";
      img.src = BASE + file;
      img.alt = title.textContent.replace(/\s+/g, " ").trim();
      img.width = 20;
      img.height = 20;
      img.loading = "lazy";
      img.decoding = "async";
      title.insertBefore(img, title.firstChild);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }
})();
