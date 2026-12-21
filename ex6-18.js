function imgchange1111() {

  //画像を変更する
  document.getElementById("logo4").src="./image/jiu.png";

  //3秒後に元に戻す
  setTimeout("mes()", 3000);

}

function mes() {

  //元の画像に戻す
  document.getElementById("logo4").src="./image/ju.jpg";
}
