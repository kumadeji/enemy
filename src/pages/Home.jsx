import { Link } from "react-router-dom";
import VkWidget from "../components/VkWidget";
import DiscordWidget from "../components/DiscordWidget";
import YouTubeEmbed from "../components/YouTubeEmbed";

export default function Home() {
  return (
    <main className="container">
      <h1>Мультиигровое сообщество ENEMY</h1>

      <section className="card">
        <h2>О сообществе</h2>
        <p className="text-justify">
          <b>Добро пожаловать, бойцы!</b>
		  <br/><br/>
		  Это наш сайт. Пока что сайт обслуживает только закрытое направление сообщества — клан по игре <b>Arma Reforger</b>. Мы предлагаем регулярные игры на четырёх проектах:
		  <ul>
            <li><b>Tactical Shift</b> — по вторникам (иногда и четвергам)</li>
            <li><b>ECHO</b> — по пятницам</li>
            <li><b>AS VDV</b> — по субботам</li>
            <li><b>Triad Tactics</b> — по воскресеньям</li>
          </ul>
		  Присутствие на играх — по возможности и по желанию!
		  <br/>
		  <b>Подавайте заявку и вступайте в наш клан! Мы ждём вас!</b>
		  <br/>
        </p>
		<img
          src="/recruiting-rounded.png"
          alt="Набор в клан ENEMY"
          style={{ width: "100%", height: "auto" }}
        />
      </section>
	  
	  <section className="card">
        <h2>Видео</h2>
		<p className="hint"><b>Трейлер нашего клана в Arma Reforger:</b></p>
		<YouTubeEmbed videoId="L372YQEQsWU" title="Трейлер клана ENEMY" />
		<p className="hint"><b>Как вступить в клан и начать играть с нами:</b></p>
		<YouTubeEmbed videoId="11yUiU-9N24" title="Как вступить в клан ENEMY" />
		<p className="hint">Ещё больше видео от наших соклановцев — в секции <Link to="/media"><b>«Видео»</b></Link>!</p>
	  </section>
	  
	  <section className="card">
        <h2>Общение</h2>
		<p className="hint">Регистрация в сообществе происходит на этом сайте, но мы общаемся в Discord!</p>
		<DiscordWidget />
	  </section>

      <section className="card">
        <h2>Новости</h2>
        <p className="hint">Подписывайтесь на нас во ВКонтакте и следите за новостями сообщества!</p>
        <VkWidget groupId={92251650} />
      </section>
    </main>
  );
}
