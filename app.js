(function () {
  var INSTALL_CMD =
    "curl -fsSL https://raw.githubusercontent.com/MatanBoo/netshift/main/scripts/install.sh | sudo sh";

  function setText(selector, value) {
    var el = document.querySelector(selector);
    if (!el || value == null || value === "") return;
    el.textContent = value;
  }

  function formatStars(count) {
    if (typeof count !== "number" || !isFinite(count) || count < 0) return null;
    return count === 1 ? "1 star" : count + " stars";
  }

  function loadRepo(repo) {
    var starsSel = '[data-stars="' + repo + '"]';
    var releaseSel = '[data-release="' + repo + '"]';

    fetch("https://api.github.com/repos/MatanBoo/" + repo, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(function (res) {
        if (!res.ok) throw new Error("repo");
        return res.json();
      })
      .then(function (data) {
        var label = formatStars(data && data.stargazers_count);
        if (label) setText(starsSel, label);
      })
      .catch(function () {});

    fetch("https://api.github.com/repos/MatanBoo/" + repo + "/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(function (res) {
        if (!res.ok) throw new Error("release");
        return res.json();
      })
      .then(function (data) {
        var tag = data && typeof data.tag_name === "string" ? data.tag_name.trim() : "";
        if (tag) setText(releaseSel, tag);
      })
      .catch(function () {});
  }

  function copyInstall() {
    var button = document.getElementById("copy-install");
    var code = document.getElementById("install-cmd");
    if (!button) return;

    function markCopied() {
      button.dataset.copied = "true";
      button.textContent = "Copied";
      window.setTimeout(function () {
        button.dataset.copied = "false";
        button.textContent = "Copy";
      }, 1600);
    }

    function fallbackCopy() {
      if (!code) return;
      var range = document.createRange();
      range.selectNodeContents(code);
      var selection = window.getSelection();
      if (!selection) return;
      selection.removeAllRanges();
      selection.addRange(range);
      try {
        document.execCommand("copy");
        markCopied();
      } catch (err) {}
      selection.removeAllRanges();
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(INSTALL_CMD).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  var copyBtn = document.getElementById("copy-install");
  if (copyBtn) copyBtn.addEventListener("click", copyInstall);

  var netshiftImg = document.getElementById("netshift-icon");
  var netshiftFallback = document.getElementById("netshift-fallback");
  if (netshiftImg && netshiftFallback) {
    netshiftImg.addEventListener("error", function () {
      netshiftImg.hidden = true;
      netshiftFallback.hidden = false;
    });
  }

  loadRepo("DeskPods");
  loadRepo("netshift");
})();
