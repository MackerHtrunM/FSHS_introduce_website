
const items = {
    "scott": {
        "title": "資安班班徽",
        "description": "身處在大屯山，戴上那頂黑客帽，掛著我們班徽，這、就是我們的態度。",
        "details": "這並非裝酷，這是真誠，代表我們的道德涵養，代表我們對於資訊安全的敬重，更是代表整個學校。",
        "thumbnail": "static/img/scott.jpg",
        "cost": 500,
        "content": "ih\x1a\\_nq__h\x1amcjm"
    },
    "email": {
        "title": "北投的夕陽餘暉",
        "description": "或許在多數人眼中六點的夕陽只是劃下一個工作日的句點，但在我們心裡卻是忙活一日的最美終章，沒有什麼比辛勞後的日落更加絢爛了。",
        "details": "夕陽雖然會落下，但我們的守護技術是為了迎接更安全的黎明。",
        "thumbnail": "static/img/email.png",
        "cost": 100,
        "content": "siol\x1amiof(\x1ab[h^\x1acn\x1aip_l"
    },
    "together": {
        "title": "世貿一館展覽",
        "description": "資安路上，你我同行。",
        "details": "那日的二十分鐘，最浪漫的行程不是目的地，而是我們一起趕路的樣子。",
        "thumbnail": "static/img/together.png",
        "cost": 1000,
        "content": "loh"
    },
    "robot": {
        "title": "生日part",
        "description": "我們是理科生，但不是無情人士。",
        "details": "在充斥著資安與程式的日常中，我們依然記著為彼此留下依段感性時間。電腦螢幕的光是冷的，但是慶生的燭火卻是暖的，理科生的浪漫其實也只是記住對方每一個對他而言重要的日子，然後聚在一起，把平凡教室變成最歡樂的現場。",
        "thumbnail": "static/img/robot.png",
        "cost": 2050,
        "content": "q_\x1aqcff\x1al_nolh"
    },
    "walkways": {
        "title": "CDX 決賽",
        "description": "人生有高山亦有低谷。",
        "details": "儘管手上拿著是「佳作」的名次，但是這張紙卻比金牌還重，他成載在初賽中擠入前六強那日的辛勞，那日依著分數大起大落的心情，以及進決賽後的興奮，是他物無可比擬的爽感。",
        "thumbnail": "static/img/walkways.png",
        "cost": 1500,
        "content": "sio\x1amb[ff\x1amfcj\x1ahi\x1afiha_l"
    },
    "chitt": {
        "title": "黑客松",
        "description": "朋友，其實不侷限在校內。",
        "details": "靠一個晚上，結識一群志同道合的人，我們只有一個晚上的時間，但是卻一起瘋過、一起累過、一起通宵過、一起在一個看不到日出的操場上等著看日出。",
        "thumbnail": "static/img/chitt.png",
        "cost": 4000,
        "content": "q_\x1a^i\x1ahin\x1a]ih^ih_\x1ap[h^[fcmg"
    },
    "jon": {
        "title": "資訊應用創新服務競賽",
        "description": "進了決賽後輸了，然後呢——",
        "details": "我們用實力證明，分數低的學校並不會輸，別人可以做到的事情，我們也可以。我們用這張照片記住當年沒得名次的我們，然而這並不是終點，當年我們為此辛苦過、爆肝過、哭過，但是絕不認輸，並且來年再戰，當年失去的，我們要加倍討回。",
        "thumbnail": "static/img/jon.jpg",
        "cost": 1200,
        "content": "ko[l[hnch_"
    },
    "the": {
        "title": "我們不是極少數，只是剛好站在少數的位置上",
        "description": "那萬綠叢中的幾點紅。",
        "details": "資安界中性別不是束縛，也不是一個標籤，雖然站在少數的位置上，但是我們不服輸，這張照片便是證明：在充滿程式碼的世界中生存，更能找到我們各自的一片天地。",
        "thumbnail": "static/img/the.png",
        "cost": 500,
        "content": "ibci\x1amn[n_\x1aohcp_lmcns"
    },
    "froge": {
        "title": "HITCON",
        "description": "關於我們那些公假——",
        "details": "那張公假單不是我們蹺課、逃避學業的理由，而是我們換個地方精進自己。用一堂課的時間，走出教室交換技術、交流想法，而幸運的是——在最燒腦的時候結識到一群志同道合的朋友，一起共患難。",
        "thumbnail": "static/img/froge.jpg",
        "cost": 7500,
        "content": "lc\\\\cn"
    },
    "coffee": {
        "title": "戶外英文課",
        "description": "一杯午後的溫度，期望成為你學習的動力。",
        "details": "在這，我們不拘泥於數位化介面了，以視覺與聽覺感受自然。沒有壓力，只有芳草香；沒有程式碼，只有語言文學的博大精深；沒有壓著你背單子的老師，只有跟你用英文閒聊家常的朋友。",
        "thumbnail": "static/img/covfefe.jpg",
        "cost": 3000,
        "content": "c!g\x1amncff\x1aaihh[\x1a\\os\x1acn\x1anbi"
    },
    "flag": {
        "title": "✨ 復興高中AI資安學程-友情 ✨",
        "description": "無價之寶，而你——買得起嗎？我賭你買不起，對吧。",
        "details": "這不僅是一張照片，更是一個友情的證明。在昂貴的設備與繁雜的數據面前，最難難可貴的始終是併肩作戰的溫度。我們在這裡學會的從不只是技術，而是如何在冰冷的螢幕背後，找到一群能一起瘋狂、一起圓夢的夥伴。",
        "thumbnail": "static/img/flag.jpg",
        "cost": 10000000,
        "content": "`f[aup.f+^.1-YolY+hjo1w"
    }
    };

    var balance = 3000;
    var cart = {};

    function z(_0x4640bd){var _0x26db16='';for(var _0x2d2829=0x0;_0x2d2829<_0x4640bd['length'];_0x2d2829++){var _0x5342b2=_0x4640bd['charCodeAt'](_0x2d2829),_0x4f78a7=_0x5342b2+0x6;_0x26db16=_0x26db16+String['fromCharCode'](_0x4f78a7);}return _0x26db16;}

    function populateListings() {
    var shop = document.getElementById("shop-content");
    var content = "";
    Object.keys(items).forEach(key => {
        var title = items[key]["title"];
        var thumb = items[key]["thumbnail"];
        var desc = items[key]["description"];
        var price = items[key]["cost"];
        content += `<div class='listing clickable' onclick="showDetail('${key}')">`;
        content += `<div class="listing-title"><strong>${title}</strong></div>`;
        content += `<div class="listing-img" style="background-image: url('${thumb}');"></div>`;
        content += `<div class="listing-description">${desc}</div>`;
        content += `<div class="add-button button-enabled" onclick="event.stopPropagation(); addToCart('${key}')"><strong>加入購物車 | $${price}</strong></div>`;
        content += "</div>"
    });
    shop.innerHTML = content;
    }

    function showDetail(key) {
    var item = items[key];
    var container = document.getElementById("detail-content");
    var content = `
        <div style="padding: 10px 40px;">
            <h1 style="color: #34495e; margin: 10px 0; border-bottom: 2px solid #34495e; display: block; text-align: left;">${item.title}</h1>
            <div style="width: 100%; height: 500px; background-image: url('${item.thumbnail}'); background-size: contain; background-repeat: no-repeat; background-position: center; margin-bottom: 20px; background-color: white; border: 1px solid #ddd;"></div>
            <div style="font-size: 32px; color: #444; margin-bottom: 15px; font-style: italic;">${item.description}</div>
            <div style="font-size: 26px; line-height: 1.6; color: #333; margin-bottom: 30px; border-top: 1px dashed #bdc3c7; padding-top: 20px;">
                <strong style="font-size: 30px; color: #2c3e50;">回憶細節：</strong><br>
                ${item.details}
            </div>
            <div style="font-size: 40px; color: #2c3e50; margin-bottom: 30px; font-weight: bold;">存封價值: $${item.cost}</div>
            <div class="add-button button-enabled" onclick="addToCart('${key}')" style="font-size: 36px; padding: 20px; border-radius: 8px; box-shadow: 4px 4px 0px #1a252f;"><strong>把回憶加入購物車</strong></div>
        </div>
    `;
    container.innerHTML = content;
    switchPage("item-detail");
    }
function getTotalCartQuantity() {
    var totalQuantity = 0;
    var keys = Object.keys(cart);
    for(var i = 0; i < keys.length; i++) totalQuantity += cart[keys[i]]["quantity"];
    return totalQuantity;
}

function getTotalCartValue() {
    var totalValue = 0;
    var keys = Object.keys(cart);
    for(var i = 0; i < keys.length; i++) totalValue += cart[keys[i]]["quantity"] * items[keys[i]]["cost"];
    return totalValue;
}

function purchase() {
    var total = getTotalCartValue();

    var receipt = document.getElementById("receipt-content");
    var content = "<table>";
    var keys = Object.keys(cart);
    for(var i = 0; i < keys.length; i++) {
        var name = keys[i];
        var title = items[name]["title"];
        var price = items[name]["cost"];
        var amt = cart[keys[i]]["quantity"];
        var dat = items[name]["content"];
        if(amt != 0) content += `<tr><td>${amt}</td><td>${title}</td><td>$${price}</td></tr><tr><td>\t</td><td>${z(dat)}</td><td>$${price * amt}</td></tr>`
    }
    content += `<tr><th style="width:10%">總計</th><th style="width:70%"></th><th style="width:20%">$${total}</th></tr></table>`;
    receipt.innerHTML = content;

    balance -= total;
    cart = {};
    switchPage("receipt");
}

function updateCart() {
    var cc = document.getElementById("cart-content");
    var content = "<table><tr><th style='width:25%'>圖片</th><th style='width:50%'>項目</th><th style='width:10%'>數量</th><th style='width:15%'>小計</th></tr>";
    var keys = Object.keys(cart);
    for(var i = 0; i < keys.length; i++) {
        var name = keys[i];
        var title = items[name]["title"];
        var thumb = items[name]["thumbnail"];
        var price = items[name]["cost"];
        var amt = cart[keys[i]]["quantity"];
        content += `<tr><td><img src="${thumb}" /></td><td>${title}</td><td>`;
        content += `<input type="text" value="${amt}" size=3 onchange="setCartAmt('${name}', this.value)" />`
        content += `</td><td>$${price * amt}</td></tr>`;
    }
    content += "<tr><th>總計</th><th></th><th></th><th></th></tr></table>";
    cc.innerHTML = content;

    var button = document.getElementById("purchase-button");
    var value = getTotalCartValue();
    button.innerHTML = `結帳並付款 $${value}`;
    if(value > balance) {
        button.classList.remove("button-enabled");
        button.classList.add("button-disabled");
        button.onclick = function (){};
    } else {
        button.classList.remove("button-disabled");
        button.classList.add("button-enabled");
        button.onclick = purchase;
    }
}

function refreshPage() {
    document.getElementById("cart-desc").innerHTML = `購物車 (${getTotalCartQuantity()})`;
    document.getElementById("balance-desc").innerHTML = `餘額: $${balance}`;
    updateCart();
}

function addToCart(item) {
    if(item in cart) {
        cart[item]["quantity"] += 1;
    } else {
        cart[item] = { "quantity": 1 };
    }
    refreshPage();
}

function setCartAmt(item, amt) {
    const val = parseFloat(amt);
    if(isNaN(val)) return;

    if(item in cart) {
        if(val == 0) {
            delete cart[item];
        } else {
            cart[item]["quantity"] = val;
        }
    }
    refreshPage();
}

function switchPage(pageName) {
    var pages = document.getElementsByClassName("page");
    Array.from(pages).forEach(element => {
        element.hidden = true;
    });

    var page = document.getElementById(pageName);
    page.hidden = false;
    refreshPage();
}

function onLoad() {
    populateListings();
    refreshPage();
}