class Todo {
  selectors = {
    root: "[data-js-todo]",
    newTaskForm: "[data-js-todo-new-task-form]",
    newTaskInput: "[data-js-todo-new-task-input]",
    searchTaskForm: "[data-js-todo-search-task-form]",
    searchTaskInput: "[data-js-todo-search-task-input]",
    totalTasks: "[data-js-todo-total-tasks]",
    deleteAllButton: "[data-js-todo-delete-all-button]",
    list: "[data-js-todo-list]",
    item: "[data-js-todo-item]",
    itemMain: "[data-js-todo-item-main]",
    itemCheckbox: "[data-js-todo-item-checkbox]",
    itemLabel: "[data-js-todo-item-label]",
    itemDeleteButton: "[data-js-todo-item-delete-button]",
    emptyMessage: "[data-js-todo-empty-message]",

    newSubtaskForm: "[data-js-todo-new-subtask-form]",
    newSubtaskInput: "[data-js-todo-new-subtask-input]",
    itemShowSubitemListButton: "[data-js-todo-item-show-subitem-list-button]",
    subitemList: "[data-js-todo-subitem-list]",
    subitem: "[data-js-todo-subitem]",
    subitemCheckbox: "[data-js-todo-subitem-checkbox]",
    subitemLabel: "[data-js-todo-subitem-label]",
    subitemDeleteButton: "[data-js-todo-subitem-delete-button]",
  };
  stateClasses = {
    isVisible: "is-visible",
    isDisappearing: "is-disappearing",
    isSubitemListHidden: "is-hidden",
  };

  localStorageKey = "todo-items";
  ///pr

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);
    this.newTaskFormElement = this.rootElement.querySelector(
      this.selectors.newTaskForm
    );
    this.newTaskInputElement = this.rootElement.querySelector(
      this.selectors.newTaskInput
    );
    this.searchTaskFormElement = this.rootElement.querySelector(
      this.selectors.searchTaskForm
    );
    this.searchTaskInputElement = this.rootElement.querySelector(
      this.selectors.searchTaskInput
    );
    this.totalTasksElement = this.rootElement.querySelector(
      this.selectors.totalTasks
    );
    this.deleteAllButtonElement = this.rootElement.querySelector(
      this.selectors.deleteAllButton
    );
    this.listElement = this.rootElement.querySelector(this.selectors.list);

    this.subitemListElement = this.rootElement.querySelector(
      this.selectors.subitemList
    ); 
    this.newSubtaskInputElement = this.rootElement.querySelector(
      this.selectors.newSubtaskInput
    );
    this.newSubtaskFormElement = this.rootElement.querySelector(
      this.selectors.newSubtaskForm
    );

    this.emptyMessageElement = this.rootElement.querySelector(
      this.selectors.emptyMessage
    );
    this.state = {
      items: this.getItemsFromLocalStorage(),
      filteredItems: null,
      searchQuery: "",
    };
    this.render();
    this.bindEvents();
  }
  getItemsFromLocalStorage() {
    const rawData = localStorage.getItem(this.localStorageKey);

    if (!rawData) return [];

    try {
      const parsedData = JSON.parse(rawData);

      return Array.isArray(parsedData) ? parsedData : [];
    } catch {
      console.error("Todo items parse error");
      return [];
    }
  }

  saveItemsToLocalStorage() {
    localStorage.setItem(
      this.localStorageKey,
      JSON.stringify(this.state.items)
    );
  }

  render() {
    this.totalTasksElement.textContent = this.state.items.length;

    this.deleteAllButtonElement.classList.toggle(
      this.stateClasses.isVisible,
      this.state.items.length > 0
    );

    const items = this.state.filteredItems ?? this.state.items;

    this.listElement.innerHTML = items
      .map(
        ({ id, title, isChecked, subtasks }) =>
          `
        <li class="todo__item todo-item" data-js-todo-item>
          <div class="todo-item__head-wrapper">
            <input type="checkbox" ${isChecked ? "checked" : ""}
            class="todo-item__checkbox" id="${id}" data-js-todo-item-checkbox>
            <label class="todo-item__label" for="${id}" data-js-todo-item-label
              >${title}</label
            >
            <div class="button-wrapper">
              <button
                class="button todo-item__show-button"
                type="button"
                aria-label="show tasks"
                title="show tasks"
                data-js-todo-item-show-subitem-list-button
              >
                ^
              </button>
              <button
                class="todo-item__delete-button"
                type="button"
                aria-label="Delete"
                title="Delete"
                data-js-todo-item-delete-button
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15 5L5 15M5 5L15 15"
                    stroke="#757575"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div class="todo-item__main-wrapper " data-js-todo-item-main>
            <ul class="todo-subitem__list" data-js-todo-subitem-list>
                ${subtasks
                  ?.map(
                    (subtask) => `
                    <li class="todo__subitem todo-subitem" data-js-todo-subitem>
                  
                <input type="checkbox" ${subtask?.isChecked ? "checked" : ""}
                class="todo-item__checkbox" id="${
                  subtask?.id
                }" data-js-todo-subitem-checkbox>
                <label class="todo-item__label" for="${
                  subtask?.id
                }" data-js-todo-subitem-label
                  >${subtask?.title}</label
                >
                
                  
                  <button
                    class="todo-item__delete-button"
                    type="button"
                    aria-label="Delete"
                    title="Delete"
                    data-js-todo-subitem-delete-button
                  >
                  <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15 5L5 15M5 5L15 15"
                        stroke="#757575"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </button>
                  </li>
                    `
                  )
                  .join("")}
            </ul>
            <form class="todo-subitem__form" data-js-todo-new-subtask-form>
              <div class="todo__field field">
                <label for="new-subtask${id}" class="field__label"
                  >New subtask title</label
                >
                <input
                  type="text"
                  class="field__input"
                  id="new-subtask${id}"
                  placeholder=" "
                  autocomplete="off"
                  data-js-todo-new-subtask-input
                />
              </div>
              <button class="button" type="submit">Add</button>
            </form>
          </div>
        </li>
        `
      )
      .join("");

    const isEmptyFilteredItems = this.state.filteredItems?.length === 0;
    const isEmptyItems = this.state.items.length === 0;

    this.emptyMessageElement.textContent = isEmptyFilteredItems
      ? "Tasks not found"
      : isEmptyItems
      ? "There are no tasks yet"
      : "";
  }

  addItem(title) {
    this.state.items.push({
      id: crypto?.randomUUID() ?? Date.now().toString(),
      title,
      isChecked: false,
      subtasks: [],
    });
    this.saveItemsToLocalStorage();
    this.render();
  }
  addSubitem(title, id) {
    this.state.items
      .find((i) => i.id === id)
      ?.subtasks.push({
        id: crypto?.randomUUID() ?? Date.now().toString(),
        title,
        isChecked: false,
      });
    this.saveItemsToLocalStorage();
    this.render();
  }

  deleteItem(id) {
    this.state.items = this.state.items.filter((item) => item.id !== id);
    this.saveItemsToLocalStorage();
    this.render();
  }

  deleteSubitem(parentId,id) {
    this.state.items = this.state.items.map(item => {
      if (item.id === parentId) {
        item.subtasks = item.subtasks.filter((item) => item.id !== id);
      }
      return item; 
    });
    this.saveItemsToLocalStorage();
    this.render();
  }

  toggleCheckedState(id) {
    this.state.items = this.state.items.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          isChecked: !item.isChecked,
        };
      }
      return item;
    });
    this.saveItemsToLocalStorage();
    this.render();
  }
 
  toggleCheckedSubstate(parentId, subtaskId) {
    this.state.items = this.state.items.map(item => {
      if (item.id === parentId) {
        item.subtasks = item.subtasks.map(sub => {
          if (sub.id === subtaskId) {
            sub.isChecked = !sub.isChecked;
          }
          return sub;
        });
      }
      return item; 
    });

    this.saveItemsToLocalStorage();
    this.render();
  }

  filter() {
    const queryFormatted = this.state.searchQuery.toLowerCase();

    this.state.filteredItems = this.state.items.filter(({ title }) => {
      const titleFormatted = title.toLowerCase();

      return titleFormatted.includes(queryFormatted);
    });

    this.render();
  }
  resetFilter() {
    this.state.filteredItems = null;
    this.state.searchQuery = "";
    this.render();
  }

  onNewTaskFormSubmit = (event) => {
    event.preventDefault();
    const newTodoItemTitle = this.newTaskInputElement.value;

    if (newTodoItemTitle.trim().length > 0) {
      this.addItem(newTodoItemTitle);
      this.resetFilter();
      this.newTaskInputElement.value = "";
      this.newTaskInputElement.focus();
    }
  };
  onNewSubtaskFormSubmit = (event) => {
    event.preventDefault();

    const form = event.target.closest(this.selectors.newSubtaskForm);

    const input = form.querySelector(this.selectors.newSubtaskInput);
    const title = input.value.trim();

    const parentItem = form.closest(this.selectors.item);
    const parentId = parentItem.querySelector(this.selectors.itemCheckbox).id;

    if (title.length > 0) {
      this.addSubitem(title, parentId);
      this.resetFilter();
      input.value = "";
      input.focus();
    }
  };

  onSearchTaskFormSubmit = (event) => {
    event.preventDefault();
  };

  onSearchTaskInputChange = ({ target }) => {
    const value = target.value.trim();

    if (value.length > 0) {
      this.state.searchQuery = value;
      this.filter();
    } else {
      this.resetFilter();
    }
  };

  onDeleteAllButtonClick = () => {
    const isConfirmed = confirm("Are you sure?");

    if (isConfirmed) {
      this.state.items = [];
      this.saveItemsToLocalStorage();
      this.render();
    }
  };

  onClick = ({ target }) => {
    if (target.matches(this.selectors.itemShowSubitemListButton)) {
      const itemElement = target.closest(this.selectors.item);
      const itemMain = itemElement.querySelector(this.selectors.itemMain);
      itemMain.classList.toggle(this.stateClasses.isSubitemListHidden);
    }

    if (target.matches(this.selectors.itemDeleteButton)) {
      const itemElement = target.closest(this.selectors.item);
      const itemCheckboxElement = itemElement.querySelector(
        this.selectors.itemCheckbox
      );

      itemElement.classList.add(this.stateClasses.isDisappearing);

      setTimeout(() => {
        this.deleteItem(itemCheckboxElement.id);
      }, 400);
    }
    if (target.matches(this.selectors.subitemDeleteButton)) {
      const subitemElement = target.closest(this.selectors.subitem);
      const parentItem = subitemElement.closest(this.selectors.item);

      subitemElement.classList.add(this.stateClasses.isDisappearing);

      const parentCheckbox = parentItem.querySelector(
        this.selectors.itemCheckbox
      );
      const parentId = parentCheckbox?.id;

      const childCheckbox = subitemElement.querySelector(
        this.selectors.subitemCheckbox
      );
      const childId = childCheckbox?.id;

      setTimeout(() => {
        this.deleteSubitem(parentId, childId);
      }, 400);
    }
  };

  onChange = (event) => {
    if (event.target.matches(this.selectors.itemCheckbox)) {
      this.toggleCheckedState(event.target.id);
    }
    if (event.target.matches(this.selectors.subitemCheckbox)) {
      const subitemElement = event.target.closest(this.selectors.subitem);
      const parentItem = subitemElement.closest(this.selectors.item);

      const parentCheckbox = parentItem.querySelector(
        this.selectors.itemCheckbox
      );
      const parentId = parentCheckbox?.id;

      this.toggleCheckedSubstate(parentId, event.target.id);
    }
  };

  bindEvents() {
    this.newTaskFormElement.addEventListener(
      "submit",
      this.onNewTaskFormSubmit
    );
    this.searchTaskFormElement.addEventListener(
      "submit",
      this.onSearchTaskFormSubmit
    );
    this.searchTaskInputElement.addEventListener(
      "input",
      this.onSearchTaskInputChange
    );
    this.deleteAllButtonElement.addEventListener(
      "click",
      this.onDeleteAllButtonClick
    );
    this.listElement.addEventListener("click", this.onClick);
    this.listElement.addEventListener("change", this.onChange);

    this.listElement.addEventListener("submit", this.onNewSubtaskFormSubmit);
  }
}

new Todo();
