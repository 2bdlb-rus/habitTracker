import * as readline from "readline";

// 1. Интерфейс Habit
interface Habit {
  id: number;
  title: string;
  done: boolean;
  createdAt: Date;
}

// 2. Класс HabitManager
class HabitManager {
  private habits: Habit[] = [];
  private nextId = 1;

  // 3. Метод добавления новой привычки
  add(title: string): void {
    const habit: Habit = {
      id: this.nextId++,
      title,
      done: false,
      createdAt: new Date(),
    };
    this.habits.push(habit);
    console.log(` Добавлена привычка: "${habit.title}" (id: ${habit.id})`);
  }

  // Метод вывода списка
  list(): void {
    if (this.habits.length === 0) {
      console.log("Список привычек пуст.");
      return;
    }
    console.log("Текущие привычки:");
    this.habits.forEach((h) => {
      console.log(
        `${h.id}. [${h.done ? "✔" : " "}] ${h.title} — создана ${h.createdAt.toLocaleString()}`
      );
    });
  }

  // Метод переключения состояния
  toggle(id: number): void {
    const habit = this.habits.find((h) => h.id === id);
    if (!habit) {
      console.log(`Привычка с id ${id} не найдена.`);
      return;
    }
    habit.done = !habit.done;
    console.log(
` Привычка "${habit.title}" теперь ${habit.done ? "выполнена " : "не выполнена "}    `);
  }
}

// --- Консольное меню ---
const manager = new HabitManager();
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log(" Привет! Это трекер привычек.");
console.log("Команды: add <название>, list, toggle <id>, exit");

rl.on("line", (input) => {
  const [command, ...args] = input.trim().split(" ");

  switch (command) {
    case "add":
      const title = args.join(" ");
      if (!title) {
        console.log(" Укажите название привычки!");
      } else {
        manager.add(title);
      }
      break;

    case "list":
      manager.list();
      break;

    case "toggle":
      const id = Number(args[0]);
      if (isNaN(id)) {
        console.log(" Укажите корректный id привычки!");
      } else {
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