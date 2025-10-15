let data = []
let myTodo = $("#myTodo")
let validasiInput = $("#validasi_input")

function renderTodoList() {
  let dataTodo = data.filter(d => d?.status !== true) ?? []
  let dataDone = data.filter(d => d?.status === true) ?? []

  $("#to_do").empty()
  $("#done").empty()

  if (dataTodo.length > 0) {
    $.each(dataTodo, function(index, item) {
      let actualIndex = data.findIndex(d => d === item)
      $("#to_do").append(
        `<li class="list-group-item">
          <div class="task-content">
            <input type="checkbox" class="task-checkbox" data-index="${actualIndex}">
            <span>${item.task_list}</span>
          </div>
          <span class="delete-btn" data-index="${actualIndex}">✕</span>
        </li>`
      )
    })
  } else {
    $("#to_do").html('<li class="list-group-item text-muted">No tasks</li>')
  }

  if (dataDone.length > 0) {
    $.each(dataDone, function(index, item) {
      let actualIndex = data.findIndex(d => d === item)
      $("#done").append(
        `<li class="list-group-item">
          <div class="task-content">
            <span class="completed">${item.task_list}</span>
          </div>
          <span class="delete-btn" data-index="${actualIndex}">✕</span>
        </li>`
      )
    })
  } else {
    $("#done").html('<li class="list-group-item text-muted">No completed tasks</li>')
  }

  $(".delete-btn").on("click", function() {
    let index = $(this).data("index")
    if (index >= 0 && index < data.length) {
      data.splice(index, 1)
      renderTodoList()
    }
  })

  $(".task-checkbox").on("change", function() {
    let index = $(this).data("index")
    if (index >= 0 && index < data.length) {
      data[index].status = true
      renderTodoList()
    }
  })
}

$("#submit").on("click", function (){
  let todoValue = myTodo.val().trim()
  
  if (todoValue === ""){
    validasiInput.html("Field tidak boleh kosong")
    return
  }

  data.push({
    task_list: todoValue,
    status: $("#checkbox").is(":checked")
  })

  myTodo.val("")
  $("#checkbox").prop("checked", false)
  validasiInput.html("")

  $('#exampleModal').modal('hide')

  renderTodoList()
  
  console.log("Current data:", data)
})

$("#myTodo").on("input", function() {
  validasiInput.html("")
})

$(document).ready(function() {
  renderTodoList()
  console.log("To-Do List initialized")
})