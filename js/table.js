//alert('hello')
// 新增数据
function addRow(){
    var table=document.getElementById('table')
    console.log(table);
    //获取插入的位置
    var length = table.rows.length;
    console.log(length)
    //插入行节点
    var newRow = table.insertRow(length);
    console.log(newRow)
    //插入列节点
    var nameCol = newRow.insertCell(0);
    var phoneCol = newRow.insertCell(1);
    var actionCol = newRow.insertCell(2);
    //修改节点文本内容(弹窗输入内容)
    nameCol.innerHTML = '未命名'
    phoneCol.innerHTML = '无联系方式'
    actionCol.innerHTML = '<button onclick="editRow(this)">新增数据</button> <button onclick="deleteRow(this)">删除数据</button>'
    if (nameVal&&phoneVal){
        nameCol.innerHTML = nameVal
        phoneCol.innerHTML = phoneVal
    }else{
        //输入为空或取消输入
      newRow.remove();
      return;
    }
}
//删除数据函数
function deleteRow(button){
    console.log(button)
    var row = button.parentNode.parentNode;
    console.log(row);
    row.parentNode.removeChild(row);
}
 //编辑数据函数
 function editRow(button){
    console.log(button)
    var row = button.parentNode.parentNode;
    var name = row.cells[0]
    var phone = row.cells[1]

    var inputName = prompt('请输入名字')
    var inputPhone = prompt('请输入联系方式')
//判断用户不是点取消
    if (inputName && inputPhone){
     name.innerHTML = inputName
     phone.innerHTML = inputPhone
    }
}

