# [RU / EN] КООП ДЛЯ ВСЕХ — The Long Dark для 2–4 игроков | Co-op for Everyone • Rust Sky EU

[**Сайт проекта**](https://ap9249570-web.github.io/Rust-Sky-EU/?lang=ru) · [**Українською**](https://ap9249570-web.github.io/Rust-Sky-EU/?lang=uk) · [**English website**](https://ap9249570-web.github.io/Rust-Sky-EU/?lang=en)

<img align="right" width="160" src="Coop.png" alt="CO-OP · 2–4 players">

**Rust Sky EU • Fakysikk • 1.4.0 Public Beta**

[**Discord Rust Sky EU**](https://discord.gg/XNqTwVnsyF) · Найти напарника, задать вопрос или сообщить об ошибке.

RU — Русский в начале  ·  [EN — English guide below](#english-guide)

Rust Sky EU — бесплатный неофициальный кооп для режима «Выживание». В мире могут играть хост и до трёх гостей. Сюжетная кампания не поддерживается.

[Предложить идею](https://github.com/ap9249570-web/Rust-Sky-EU/issues/1) · [Все выпуски](https://github.com/ap9249570-web/Rust-Sky-EU/releases)

**[Скачать Rust-Sky-EU.exe · 1.4.0](https://github.com/ap9249570-web/Rust-Sky-EU/releases/download/v1.4.0/Rust-Sky-EU.exe)**

**Правила нового мира.** На всех ПК нужна 1.4.0. Сначала сделайте копию сохранений. Хост выбирает «Новая игра» → «Правила мира». Старые миры сохраняют прежние правила.

- **Личный** даёт каждому свою стартовую добычу. **Классика** оставляет по техническому рюкзаку каждому, остальная добыча общая при ×1.
- **Баланс** даёт каждому еду, лекарства, одежду и технический рюкзак. Оружие, патроны и инструменты делите на всю группу.
- **Хардкор** предлагает общую добычу при ×0,5 без помощи стимулятором. В режиме **Последний выживший** игроки стартуют отдельно, первый погибший проигрывает.
- Вручную можно изменить категории добычи, обмен, совместный старт, урон другу и помощь стимулятором. Множитель от ×0,5 до ×3 влияет на шанс случайных находок и размер стопок в ящиках. Точное число вещей зависит от мира.

Проверили четыре локальных клиента. Игру и голос на четырёх ПК ещё нужно проверить. Начните с тестового мира. Три места гостей закреплены за первыми тремя адресами Radmin VPN в мире. При смене адреса место автоматически не переносится. В старом мире первым должен войти прежний гость. Новым гостям не выдаётся личная добыча из уже обысканных ящиков.

## Установка на всех ПК

1. Каждому нужна своя Steam-копия The Long Dark на Windows x64. Проверенная версия игры 2.61, сборка 191146. Оставьте около 4,3 ГБ для копии игры плюс место для резервных копий. Для первого теста создайте новый мир.
2. Запустите обычную игру один раз и закройте её. Сохраните резервную копию профиля. Установите [Radmin VPN](https://www.radmin-vpn.com/) и, если лаунчер попросит, .NET Runtime 6 x64.
3. Откройте на GitHub раздел Releases и скачайте Rust-Sky-EU.exe из Assets. Запустите лаунчер и выберите RU, UA или EN. Укажите tld.exe из Steam и нажмите «Установить». Лаунчер сделает отдельную копию. При обновлении выберите уже созданную копию и нажмите «Обновить».
4. Скачайте AudioCore.dll со [страницы автора AudioCore 3.1.5](https://github.com/DigitalzombieTLD/AudioCore/releases/tag/v3.1.5). В лаунчере откройте «Игра и файлы» → «Открыть папку». Положите DLL в папку Plugins отдельной копии. Если файл этой версии уже есть, пропустите шаг.
5. Оставьте Steam открытым и нажмите «Играть». Первый запуск может занять несколько минут. У всех игроков должна быть одна версия мода.

## Как встретиться

1. Хост создаёт частную сеть Radmin VPN, друг входит в неё. Передавайте пароль только друг другу. Проверьте, что все ПК видны в сети.
2. Хост выбирает «Мультиплеер» → «Создать сервер» → «Новая игра» → «Правила мира» → «Продолжить» → «Выживание». Создайте персонажа и дождитесь появления в мире.
3. Друг выбирает «Мультиплеер» → «Присоединиться» и вводит адрес хоста из Radmin VPN вида 26.x.x.x. Если соединения нет, проверьте версии и доступ игры через интерфейс Radmin VPN. Игра использует UDP 37855, голос — UDP 37850.
4. Удерживайте V для разговора, нажимайте Y или N для голосования за пропуск времени. Если включён обмен в ящиках, оставьте вещь в обысканном ящике для друга.

## Как продолжить и сообщить об ошибке

Закройте контейнеры, выберите «Сохранить» в меню паузы и дождитесь подтверждения. Мир хранится у хоста, персонажи — на своих ПК. В следующий раз тот же хост выбирает «Загрузить игру», друг подключается как раньше. Каждый продолжит со своего места.

В свежей версии доработаны переходы через двери. Если после выхода виден дом без пола, не сохраняйтесь вручную. Перезайдите и сообщите, в каком доме это произошло. Сборка ещё проходит проверку вместе.

Нашли баг? Пишите в комментарии Steam или в [GitHub Issues](https://github.com/ap9249570-web/Rust-Sky-EU/issues). Укажите версии игры и мода, кто был хостом, локацию и действия перед ошибкой. Не публикуйте IP, пароль и полные журналы. Постараюсь воспроизвести и исправить. Делитесь руководством с друзьями!

### [Поддержать Fakysikk](https://ap9249570-web.github.io/Rust-Sky-EU/?lang=ru#support)

Добровольная благодарность автору без бонусов. Мод бесплатный для всех. Только **USDT в сети TON**.

`UQCbjctNgKYop-J8CwV89el0a-6Z-Axk_t0EkBFr3xoaNlmW`

## English guide

[Setup on the website](https://ap9249570-web.github.io/Rust-Sky-EU/?lang=en#setup) · [Suggest a feature](https://github.com/ap9249570-web/Rust-Sky-EU/issues/1)

[**Join Rust Sky EU on Discord**](https://discord.gg/XNqTwVnsyF) · Find a partner, ask a question or report a bug.

**[Download the Windows launcher](https://github.com/ap9249570-web/Rust-Sky-EU/releases/download/v1.4.0/Rust-Sky-EU.exe)**

**New world rules.** Back up your saves and update all PCs to 1.4.0. The host chooses New Game → World rules. Existing worlds keep their previous rules.

- **Personal** gives each player their own starting loot. **Classic** shares loot at 1× with one technical backpack per player.
- **Balanced** gives each player food, meds, clothing and a technical backpack. You share tools, guns and ammo.
- **Hardcore** uses shared loot at 0.5× with stim revival off. **Last survivor** starts you apart and the first player to die loses.
- Customize loot categories, item sharing, starting together, friendly fire and stim revival. The 0.5× to 3× multiplier changes random spawn chances and container stack sizes. Exact item counts vary.

Four local clients passed the server test. Gameplay and voice on four PCs still need testing. Start a test world. Guest slots are tied to the first three guest Radmin VPN addresses per world. Slots do not transfer automatically. In older worlds, have the original guest join first. New guests get no personal loot from previously searched containers.

I recently put together Rust Sky EU, a free, unofficial co-op mod. Each world supports **2–4 players, one host and up to three guests**. Survival only. All players need their own Steam copy on Windows x64. Tested with The Long Dark 2.61, build 191146. Allow about 4.3 GB per PC plus backup space.

1. Launch the original game once, close it and back up your saves. Install [Radmin VPN](https://www.radmin-vpn.com/) and .NET Runtime 6 x64 if prompted.
2. All players should download the same Rust-Sky-EU.exe from [GitHub Releases → Assets](https://github.com/ap9249570-web/Rust-Sky-EU/releases). Choose EN, select the Steam game’s tld.exe and click Install. The launcher creates a separate copy. For updates, select your existing modded copy and click Update.
3. Download AudioCore.dll from the [AudioCore 3.1.5 release](https://github.com/DigitalzombieTLD/AudioCore/releases/tag/v3.1.5). Choose Game & files → Open folder and place it in the modded copy’s Plugins folder unless already installed.
4. Keep Steam running and select Play. The first launch can take several minutes. For English in-game messages, select English in the game as well.
5. The host creates a private Radmin VPN network and the guest joins. Check that all PCs are online. The host opens Multiplayer, hosts a new Survival game and enters the world. Start with a test world.
6. The guest selects Join and enters the host’s Radmin VPN address, such as 26.x.x.x. Check matching versions and Radmin VPN access if connecting fails. The game uses UDP 37855 and voice uses UDP 37850.
7. Hold V to talk and press Y or N to vote on time skips. With Share deposits enabled, leave an item in a searched container for your friend.
8. Close containers, select Save in the pause menu and wait for confirmation. The same host loads the world next time and the guest rejoins. Each character resumes at their saved position.

This is a new beta. Door transitions still need four-PC testing. If the floor disappears, avoid manual saves and rejoin. Tell me about bugs in Steam comments or [GitHub Issues](https://github.com/ap9249570-web/Rust-Sky-EU/issues). Include both versions, host or guest, location and steps. Keep IP addresses, passwords and full logs private. I’ll try to reproduce and fix the issue. Share this guide with a friend!

### [Support Fakysikk](https://ap9249570-web.github.io/Rust-Sky-EU/?lang=en#support)

Tips are optional and give no perks. The mod is free for everyone. **USDT on TON only**.

`UQCbjctNgKYop-J8CwV89el0a-6Z-Axk_t0EkBFr3xoaNlmW`

© 2026 Fakysikk · Rust Sky EU. Based on [Sky Co-op Reborn](https://github.com/Filigrani/SkyCoop) by Filigrani and REDcat. The Long Dark belongs to Hinterland Studio. This is an independent community project.
