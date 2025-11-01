"use strict";
exports.__esModule = true;
var readline = require("readline");
// 2. Класс HabitManager
var HabitManager = /** @class */ (function () {
    function HabitManager() {
        this.habits = [];
        this.nextId = 1;
    }
    // 3. Метод добавления новой привычки
    HabitManager.prototype.add = function (title) {
        var habit = {
            id: this.nextId++,
            title: title,
            done: false,
            createdAt: new Date()
        };
        this.habits.push(habit);
        console.log(" \u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430 \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0430: \"".concat(habit.title, "\" (id: ").concat(habit.id, ")"));
    };
    // Метод вывода списка
    HabitManager.prototype.list = function () {
        if (this.habits.length === 0) {
            console.log("Список привычек пуст.");
            return;
        }
        console.log("Текущие привычки:");
        this.habits.forEach(function (h) {
            console.log("".concat(h.id, ". [").concat(h.done ? "✔" : " ", "] ").concat(h.title, " \u2014 \u0441\u043E\u0437\u0434\u0430\u043D\u0430 ").concat(h.createdAt.toLocaleString()));
        });
    };
    // Метод переключения состояния
    HabitManager.prototype.toggle = function (id) {
        var habit = this.habits.find(function (h) { return h.id === id; });
        if (!habit) {
            console.log("\u041F\u0440\u0438\u0432\u044B\u0447\u043A\u0430 \u0441 id ".concat(id, " \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430."));
            return;
        }
        habit.done = !habit.done;
        console.log(" \u041F\u0440\u0438\u0432\u044B\u0447\u043A\u0430 \"".concat(habit.title, "\" \u0442\u0435\u043F\u0435\u0440\u044C ").concat(habit.done ? "выполнена " : "не выполнена ", "    "));
    };
    return HabitManager;
}());
// --- Консольное меню ---
var manager = new HabitManager();
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log(" Привет! Это трекер привычек.");
console.log("Команды: add <название>, list, toggle <id>, exit");
rl.on("line", function (input) {
    var _a = input.trim().split(" "), command = _a[0], args = _a.slice(1);
    switch (command) {
        case "add":
            var title = args.join(" ");
            if (!title) {
                console.log(" Укажите название привычки!");
            }
            else {
                manager.add(title);
            }
            break;
        case "list":
            manager.list();
            break;
        case "toggle":
            var id = Number(args[0]);
            if (isNaN(id)) {
                console.log(" Укажите корректный id привычки!");
            }
            else {
                manager.toggle(id);
            }
            break;
        case "exit":
            console.log(" Выход из программы.");
            rl.close();
            break;
        default:
            console.log(" Неизвестная команда. Используй: add, list, toggle, exit");
    }
});
