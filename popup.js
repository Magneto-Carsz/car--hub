function showPopup(title, message, redirect = null) {

    const oldPopup = document.getElementById("customPopup");
    if (oldPopup) oldPopup.remove();

    const popup = document.createElement("div");
    popup.id = "customPopup";

    popup.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.6);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 99999999999;
    `;

    popup.innerHTML = `
        <div style="
            background:#fff;
            width:420px;
            max-width:90%;
            border-radius:25px;
            padding:35px;
            text-align:center;
            box-shadow:0 15px 40px rgba(0,0,0,.3);
            position:relative;
        ">

            <span id="popupClose"
                style="
                position:absolute;
                top:10px;
                right:20px;
                font-size:35px;
                cursor:pointer;
                ">&times;</span>

            <h2 style="
                font-size:38px;
                font-weight:bold;
                margin-bottom:20px;
            ">
                ${title}
            </h2>

            <p style="
                font-size:20px;
                margin-bottom:30px;
            ">
                ${message}
            </p>

            <button id="popupOk"
                style="
                background:#dc2626;
                color:white;
                border:none;
                padding:12px 40px;
                border-radius:12px;
                font-size:18px;
                cursor:pointer;
                ">
                OK
            </button>

        </div>
    `;

    document.body.appendChild(popup);

    popup.querySelector("#popupClose").addEventListener("click", () => {
        popup.remove();
        if (redirect) window.location.href = redirect;
    });

    popup.querySelector("#popupOk").addEventListener("click", () => {
        popup.remove();
        if (redirect) window.location.href = redirect;
    });

}

window.showPopup = showPopup;
