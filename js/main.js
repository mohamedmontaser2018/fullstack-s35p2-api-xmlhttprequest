// Async ===> the page keeps working while the request is on its way
function getApi() {
  var xhttp = new XMLHttpRequest();
  var status = document.getElementById("status");

  // called every time readyState changes (0 → 1 → 2 → 3 → 4)
  xhttp.onreadystatechange = function () {
    status.textContent = "readyState = " + xhttp.readyState;
    // 4 = request finished and response is ready, 200 = "OK"
    if (xhttp.readyState == 4 && xhttp.status == 200) {
      var result = xhttp.responseText;      // string
      var photos = JSON.parse(result);      // string → array of objects
      status.textContent = photos.length + " photos received (showing 24)";
      display(photos.slice(0, 24));
    } else if (xhttp.readyState == 4) {
      status.textContent = "Error: status " + xhttp.status;
    }
  };

  xhttp.open("GET", "https://jsonplaceholder.typicode.com/photos", true); // method, url, async
  xhttp.send();
}

function display(photos) {
  var cartona = "";
  for (var i = 0; i < photos.length; i++) {
    cartona += `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="card h-100">
          <img src="${photos[i].thumbnailUrl}" class="card-img-top" alt="${photos[i].title}">
          <div class="card-body">
            <span class="badge bg-secondary">#${photos[i].id}</span>
            <p class="card-text small mt-2">${photos[i].title}</p>
          </div>
        </div>
      </div>`;
  }
  document.getElementById("photos").innerHTML = cartona;
}
