const undo = document.querySelector("#undo");
const redo = document.querySelector("#redo");
const color = document.querySelector("#color");
const square = document.querySelector(".square");


let count = 0;
square.textContent = `${count}`;

let undoColors = [];
let redoColors = [];
let undoTextColors = [];
let redoTextColors = [];
let currentColor = "rgb(255, 255, 255)";
let numberColor = "";


const undoHistory = document.querySelector(".undo");
const redoHistory = document.querySelector(".redo");
let draggables = [];
draggables = document.querySelectorAll(".draggable1");


function ColorPicker() {
  let color1 = Math.round((Math.random() * 1000) % 256);
  let color2 = Math.round((color1 + Math.random() * 1000 % 128) % 256);
  let color3 = Math.round((color1 + Math.random() * 1000 % 128) % 256);
  currentColor = "rgb(" + `${color1}` + ", " + `${color2}` + ", " + `${color3}` + ")";

  let color11 = String(300 - Number(color1));
  let color21 = String(300 - Number(color2));
  let color31 = String(255 - Number(color3));
  numberColor = "rgb(" + `${color11}` + ", " + `${color21}` + ", " + `${color31}` + ")";

  return 0;
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.draggable1:not(.dragging)')]

  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect()
    const offset = y - box.top - box.height / 2
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child }
    } else {
      return closest
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element
}

function getTouchAfterElement(container, touchY) {
  const draggableElements = [...container.querySelectorAll('.draggable1:not(.dragging)')];

  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = touchY - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}


function isTouchOverElement(touch, element) {
  if (!touch || !element || typeof element.getBoundingClientRect !== 'function') return false;

  const rect = element.getBoundingClientRect();

  if (rect.width === 0 || rect.height === 0) return false;

  return (
    touch.clientX >= rect.left &&
    touch.clientX <= rect.right &&
    touch.clientY >= rect.top &&
    touch.clientY <= rect.bottom
  );
}



color.onclick = () => {
  count++;
  square.textContent = `${count}`;

  undoColors.push(currentColor);
  undoTextColors.push(numberColor);
  ColorPicker();
  square.style.backgroundColor = `${currentColor}`;
  square.style.color = `${numberColor}`;

  var div1 = document.createElement("div");
  div1.classList.add("draggable1");
  div1.style.width = "100px";
  div1.style.height = "30px";
  div1.style.borderRadius = " 3px";
  div1.draggable = "true";
  div1.style.borderColor = "rgba(255, 253, 253, 0.404)";
  div1.style.marginBlock = "7px";
  div1.style.background = undoColors[undoColors.length - 1];
  undoHistory.appendChild(div1);

  div1.addEventListener("dragstart", () => {
    div1.classList.add("dragging");
  });

  div1.addEventListener("dragend", () => {
    div1.classList.remove("dragging");
  });

  div1.addEventListener('touchstart', (e) => {
    e.preventDefault();
    div1.classList.add("dragging");
    initialX = e.touches[0].clientX - div1.offsetLeft;
    initialY = e.touches[0].clientY - div1.offsetTop;
  });

  div1.addEventListener('touchmove', (e) => {
    const touch = e.changedTouches[0];

    if (isTouchOverElement(touch, undoHistory)) {
      const afterElement = getTouchAfterElement(undoHistory, touch.clientY);
      if (!afterElement) {
        undoHistory.appendChild(div1);
      }
      else {
        undoHistory.insertBefore(div1, afterElement);
      }
      syncColorsFromDOM(undoHistory, undoColors);

    }
    else if (isTouchOverElement(touch, document.querySelector(".undo-shadow"))) {
      redoHistory.appendChild(div1);
      syncColorsFromDOM(redoHistory, redoColors);
    }

  });

  div1.addEventListener('touchend', (e) => {
    div1.classList.remove("dragging");
  });
};



undo.onclick = () => {

  if (undoColors.length == 0) {
    alert("Can't undo!");
  }
  else {
    redoColors.push(currentColor);
    redoTextColors.push(numberColor);

    var div1 = document.createElement("div");
    div1.classList.add("draggable1");
    div1.style.width = "100px";
    div1.style.height = "30px";
    div1.style.borderRadius = " 3px";
    div1.draggable = "true";
    div1.style.borderColor = "rgba(255, 253, 253, 0.404)";
    div1.style.marginBlock = "7px";
    div1.style.background = currentColor;
    redoHistory.appendChild(div1);
    undoHistory.removeChild(undoHistory.lastChild);

    div1.addEventListener('dragstart', (e) => {
      div1.classList.add('dragging');
    });

    div1.addEventListener('dragend', (e) => {
      div1.classList.remove('dragging');
    });
    div1.addEventListener('touchstart', (e) => {
      e.preventDefault();
      div1.classList.add("dragging");
      initialX = e.touches[0].clientX - div1.offsetLeft;
      initialY = e.touches[0].clientY - div1.offsetTop;
    });

    div1.addEventListener('touchmove', (e) => {
      const touch = e.changedTouches[0];

      if (isTouchOverElement(touch, redoHistory)) {
        const afterElement = getTouchAfterElement(redoHistory, touch.clientY);
        if (!afterElement) {
          redoHistory.appendChild(div1);
        }
        else {
          redoHistory.insertBefore(div1, afterElement);
        }
        syncColorsFromDOM(redoHistory, redoColors);

      }
      else if (isTouchOverElement(touch, document.querySelector(".redo-shadow"))) {
        undoHistory.appendChild(div1);
        syncColorsFromDOM(undoHistory, undoColors);
      }

    });

    div1.addEventListener('touchend', (e) => {
      div1.classList.remove("dragging");
    });

    currentColor = undoColors[undoColors.length - 1];
    numberColor = undoTextColors[undoColors.length - 1];
    square.style.backgroundColor = `${currentColor}`;
    square.style.color = `${numberColor}`;

    undoColors.pop();
    undoTextColors.pop();
  }
};


redo.onclick = () => {

  if (redoColors.length == 0) {
    alert("Can't redo!");
  }
  else {
    undoColors.push(currentColor);
    undoTextColors.push(numberColor);
    console.log(redoColors);
    console.log(currentColor);
    var div1 = document.createElement("div");
    div1.classList.add("draggable1");
    div1.style.width = "100px";
    div1.style.height = "30px";
    div1.style.minHeight = "30px";
    div1.style.borderRadius = " 3px";
    div1.style.borderColor = "rgba(255, 253, 253, 0.404)";
    div1.draggable = "true";
    div1.style.marginBlock = "7px";
    div1.style.background = currentColor;
    undoHistory.appendChild(div1);
    redoHistory.removeChild(redoHistory.lastChild);

    div1.addEventListener('dragstart', (e) => {
      div1.classList.add('dragging');
    });

    div1.addEventListener('dragend', (e) => {
      div1.classList.remove('dragging');
    });

    div1.addEventListener('touchstart', (e) => {
      e.preventDefault();
      div1.classList.add("dragging");
      initialX = e.touches[0].clientX - div1.offsetLeft;
      initialY = e.touches[0].clientY - div1.offsetTop;
    });

    div1.addEventListener('touchmove', (e) => {
      const touch = e.changedTouches[0];

      if (isTouchOverElement(touch, undoHistory)) {
        const afterElement = getTouchAfterElement(undoHistory, touch.clientY);
        if (!afterElement) {
          undoHistory.appendChild(div1);
        }
        else {
          undoHistory.insertBefore(div1, afterElement);
        }
        syncColorsFromDOM(undoHistory, undoColors);

      }
      else if (isTouchOverElement(touch, document.querySelector(".undo-shadow"))) {
        redoHistory.appendChild(div1);
        syncColorsFromDOM(redoHistory, redoColors);
      }

    });

    div1.addEventListener('touchend', (e) => {
      div1.classList.remove("dragging");
    });


    currentColor = redoColors[redoColors.length - 1];
    numberColor = redoTextColors[redoColors.length - 1];
    console.log(currentColor);

    redoColors.pop();
    redoTextColors.pop();

    square.style.backgroundColor = `${currentColor}`;
    square.style.color = `${numberColor}`;
  }
};




const sidebar = document.querySelector(".undo");
const sidebarRight = document.querySelector(".redo");
const sidebarShadow = document.querySelector(".undo-shadow");
const sidebarRightShadow = document.querySelector(".redo-shadow");

let touchStartX = 0;
let touchEndX = 0;

function syncColorsFromDOM(container, colorArray) {
  const divs = [...container.querySelectorAll('.draggable1')];
  colorArray.length = 0;
  for (const div of divs) {
    colorArray.push(div.style.background);
  }
}

function handleTouchStart(event) {
  const firstTouch = event.changedTouches[0];
  const yCoordinateClient = firstTouch.clientY;
  return yCoordinateClient;
}





/*  Visual list handlers  */

undoHistory.addEventListener('dragover', e => {
  e.preventDefault();
  const afterElement = getDragAfterElement(undoHistory, e.clientY);
  const draggable = document.querySelector('.dragging');
  if (!draggable) return;

  if (afterElement == null) {
    undoHistory.appendChild(draggable);
  } else {
    undoHistory.insertBefore(draggable, afterElement);
  }
});
undoHistory.addEventListener('drop', () => {
  syncColorsFromDOM(undoHistory, undoColors);
  console.log('Undo colors synced:', undoColors);
});


redoHistory.addEventListener('dragover', e => {
  e.preventDefault();
  const afterElement = getDragAfterElement(redoHistory, e.clientY);
  const draggable = document.querySelector('.dragging');
  if (!draggable) return;

  if (afterElement == null) {
    redoHistory.appendChild(draggable);
  } else {
    redoHistory.insertBefore(draggable, afterElement);
  }
});
redoHistory.addEventListener('drop', () => {
  syncColorsFromDOM(redoHistory, redoColors);
  console.log('Redo colors synced:', redoColors);
});



document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;

  if (touchStartX < touchEndX && !sidebarRight.classList.contains('active')) {
    handleSwipeGesture();
  }
  else if (touchStartX < touchEndX && sidebarRight.classList.contains('active')) {
    handleSwipeGestureRight();
  }
  else if (touchStartX > touchEndX && !sidebar.classList.contains('active')) {
    handleSwipeGestureRight();
  }
  else {
    handleSwipeGesture();
  }
}, false);

function handleSwipeGesture() {
  const swipeDistance = touchEndX - touchStartX;
  if (swipeDistance > 80 && !sidebar.classList.contains('active')) {
    sidebarShadow.style.visibility = "visible";
    sidebar.classList.add('active');
  }
  if (swipeDistance < -80 && sidebar.classList.contains('active')) {
    sidebar.classList.remove('active');
    sidebarShadow.style.visibility = "hidden";
    sidebarShadow.style.transition = "0.2s ease-out";
  }
}

function handleSwipeGestureRight() {
  const swipeDistance = touchEndX - touchStartX;

  if (swipeDistance < 80 && !sidebarRight.classList.contains('active')) {
    sidebarRightShadow.style.visibility = "visible";
    sidebarRight.classList.add('active');
  }
  if (swipeDistance > -80 && sidebarRight.classList.contains('active')) {
    sidebarRight.classList.remove('active');
    sidebar.classList.remove('active');
    sidebarRightShadow.style.visibility = "hidden";
    sidebarRightShadow.style.transition = "0.2s ease-out";
  }
}


const mql = window.matchMedia("(width <= 768px)");

mql.onchange = (e) => {
  if (e.matches) {
    if (sidebarShadow.style.visibility === "visible") {

      let draggable = document.querySelector('.dragging');

      draggable.addEventListener('touchend', e => {
        const dragging = document.querySelector('.dragging');
        if (!dragging) return;

        dragging.classList.remove('dragging');
        const touch = e.changedTouches[0];
        const afterElement = getTouchAfterElement(newDropZone, touch.clientY);

        if (!afterElement) {
          newDropZone.appendChild(dragging);
        } else {
          newDropZone.insertBefore(dragging, afterElement);
        }

        syncColorsFromDOM(newDropZone, undoColors);
        dragging.style.left = '';
        dragging.style.top = '';

      });
    }
    else if (sidebarRightShadow.style.visibility === "visible") {

      let draggable = document.querySelector('.dragging');

      draggable.addEventListener('touchend', e => {
        const dragging = document.querySelector('.dragging');
        if (!dragging) return;

        dragging.classList.remove('dragging');
        const touch = e.changedTouches[0];
        const afterElement = getTouchAfterElement(newDropZone, touch.clientY);

        if (!afterElement) {
          newDropZone.appendChild(dragging);
        } else {
          newDropZone.insertBefore(dragging, afterElement);
        }

        syncColorsFromDOM(newDropZone, undoColors);
        dragging.style.left = '';
        dragging.style.top = '';

      });
    }


  };
}

