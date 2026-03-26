
function save()
{
    let link = document.getElementById("link").value
    let name = document.getElementById("name").value
    let cost = document.getElementById("cost").value
    

    if(name == "" || cost == "" || link == "")
    {
        alert("Please fill all the fields...!!!")
    }
    else{

        let btn = document.getElementById("btn").innerHTML

        if(btn == "Add FLOWER")
        {
            let new_flower = {
                "link": link,
                "name": name,
                "cost": cost
            }

            if(localStorage.getItem('allflowers'))
            {
                let allcost = JSON.parse(localStorage.getItem('allflowers'))
                allcost.push(new_flower)
                localStorage.setItem('allflowers', JSON.stringify(allcost))
            }
            else{
                let allcost = []
                allcost.push(new_flower)
                localStorage.setItem('allflowers', JSON.stringify(allcost))
            }
            alert("Flower added successfully")
        }
        else{
            let allcost = JSON.parse(localStorage.getItem('allflowers'))
            let selectedIndex = localStorage.getItem('selectedIndex')
            allcost[selectedIndex].link = link
            allcost[selectedIndex].name = name
            allcost[selectedIndex].cost = cost
            

            localStorage.setItem('allflowers', JSON.stringify(allcost))

            alert("Flower updated")

            window.location.href = "flower11.html"
        }

        
        document.getElementById("link").value = ""
        document.getElementById("name").value = ""
        document.getElementById("cost").value = ""
        
        
        display()
    }
}

function display()
{
    if(localStorage.getItem('allflowers'))
    {
        let allflowers = JSON.parse(localStorage.getItem('allflowers'))

        let temp = ''
        for(let i=0; i<allflowers.length; i++)
        {
            temp += `
                <tr>
                    <td><img src="${allflowers[i].link}" alt="${allflowers[i].name}" style="height:100px; width: 100%"></td>
                    <td>${allflowers[i].name}</td>
                    <td>${allflowers[i].cost}</td>
                    
                    <td>
                        <button onclick="editflower(${i})">Edit</button>
                        <button onclick="deleteflower(${i})">Delete</button>
                    </td>
                </tr>
            `
        }

        document.getElementById("result").innerHTML = temp
    }
    else{
        document.getElementById("result").innerHTML = "There are no records"
    }

    
}

function deleteflower(index)
{
    if(confirm("Are u sure to delete this record? "))
    {
        let allflowers = JSON.parse(localStorage.getItem('allflowers'))
        allflowers.splice(index, 1);
        localStorage.setItem('allflowers', JSON.stringify(allflowers))

        alert("Flower deleted")
        display()
    }
}

function editflower(index)
{
    let allflowers = JSON.parse(localStorage.getItem('allflowers'))  
    localStorage.setItem("selectedIndex", index) 

    window.location.href = "floweredit.html"
    
}

function getDetails()
{
    let index = localStorage.getItem('selectedIndex')
    let allflowers = JSON.parse(localStorage.getItem('allflowers')) 

     document.getElementById("name").value = allflowers[index].name
    document.getElementById("cost").value = allflowers[index].cost
    document.getElementById("link").value = allflowers[index].link
}
function filter()
{
    let searchinput = document.getElementById('searchinput').value
    searchinput = searchinput.toLowerCase()

    if(localStorage.getItem('allflowers'))
    {
        let allflowers = JSON.parse(localStorage.getItem('allflowers'))

        let temp = ''
        for(let i=0; i<allflowers.length; i++)
        {
            let name = (allflowers[i].name).toLowerCase()
            if(name.indexOf(searchinput)>-1)  
            {
                temp += `
                <tr>
                    <td><img src="${allflowers[i].link}" alt="${allflowers[i].name}" style="height:200px"></td>
                    <td>${allflowers[i].name}</td>
                    <td>${allflowers[i].cost}</td>
                    
                    <td>
                        <button onclick="editflower(${i})">Edit</button>
                        <button onclick="deleteflower(${i})">Delete</button>
                    </td>
                </tr>
            `
            }
        }

        document.getElementById("result").innerHTML = temp
    }
    else{
        document.getElementById("result").innerHTML = "There are no records"
    }

    
}