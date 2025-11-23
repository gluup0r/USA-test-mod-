$(document).ready(function () {

    let wordsEasy = [
        { eng: "flag", ua: "прапор" },
        { eng: "burger", ua: "бургер" },
        { eng: "dream", ua: "мрія" },
        { eng: "eagle", ua: "орел" },
        { eng: "nation", ua: "нація" }
    ];

    let wordsMedium = [
        { eng: "freedom", ua: "свобода" },
        { eng: "liberty", ua: "воля" },
        { eng: "justice", ua: "справедливість" },
        { eng: "independence", ua: "незалежність" },
        { eng: "democracy", ua: "демократія" }
    ];

    let wordsHard = [
        { eng: "constitution", ua: "конституція" },
        { eng: "amendment", ua: "поправка" },
        { eng: "revolution", ua: "революція" },
        { eng: "legislation", ua: "законодавство" },
        { eng: "entrepreneurship", ua: "підприємництво" }
    ];

    let words = [];

    let index = 0;
    let correct = 0;
    let wrong = 0;
    let difficulty = "";

    $("#start").click(function () {

        difficulty = $("#difficulty").val();

        if (difficulty === "easy") {
            words = [...wordsEasy];
        } else if (difficulty === "medium") {
            words = [...wordsMedium];
        } else if (difficulty === "hard") {
            words = [...wordsHard];
        }

        words = words.sort(() => Math.random() - 0.5);

        index = 0;
        correct = 0;
        wrong = 0;

        $("#correct").text(0);
        $("#wrong").text(0);
        $("#total").text(words.length);
        $("#step").text(1);

        $("#card").text(words[0].eng);
        $("#game").fadeIn();
        $("#answer").val("").focus();
    });

    $("#card").click(function () {

        let userAnswer = $("#answer").val().trim().toLowerCase();
        let correctAnswer = words[index].ua;

        if (userAnswer === "") {
            alert("Введіть переклад!");
            return;
        }

        if (userAnswer === correctAnswer) {
            correct++;
            $("#correct").text(correct);
        } else {
            wrong++;
            $("#wrong").text(wrong);
        }

        index++;

        if (index >= words.length) {
            let percent = (correct / words.length) * 100;
            let levelText = "";

            if (percent >= 90) levelText = "🇺🇸 You're 100% American!";
            else if (percent >= 70) levelText = "You could get a US Visa!";
            else if (percent >= 50) levelText = "You're half-American!";
            else levelText = "Sorry, але ти ще не американець";

            $("#level").text(levelText);
            $("#modal").fadeIn();
            return;
        }

        $("#card").text(words[index].eng);
        $("#step").text(index + 1);
        $("#answer").val("").focus();
    });

    $("#closeModal").click(function () {
        $("#modal").fadeOut();
    });

});
