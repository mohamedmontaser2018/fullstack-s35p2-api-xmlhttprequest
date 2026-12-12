# Session 35 – API Part 2: XMLHttpRequest

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"Session35_ API Part2"*.

## What the session covered
- What an **API** (Application Programming Interface) is and what **asynchronous** means.
- Reading the W3Schools AJAX pages (`XMLHttpRequest`, `onreadystatechange`, `readyState`, `status`).
- Exploring the fake REST API **jsonplaceholder.typicode.com/photos** (id, title, url, thumbnailUrl).
- Writing `getApi()` step by step:
  ```js
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function () {
    if (xhttp.readyState == 4 && xhttp.status == 200) {
      var result = xhttp.responseText; // string
    }
  };
  xhttp.open("GET", url);
  xhttp.send();
  ```
- Calling it from a button (`onclick="getApi()"`), `responseText` is a **string** → `JSON.parse()`.

## Project
A photo gallery: clicking **Click** requests the photos and renders Bootstrap cards.

## Run
Open `index.html` (needs internet).
