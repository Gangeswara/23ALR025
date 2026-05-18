// let notifications = document.querySelector('.notifications');

// fetch("http://4.224.186.213/evaluation-service/notifications", { credentials: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJnYW5nZXN3YXJhamouMjNhaW1Aa29uZ3UuZWR1IiwiZXhwIjoxNzc5MDgyMjEyLCJpYXQiOjE3NzkwODEzMTIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyZjIwNTIyYy01MDYxLTQ3MGMtOTk1Zi00ZTM5ZTExZDUwODUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJnYW5nZXN3YXJhIiwic3ViIjoiODZhNzgzYWQtZjEzMi00MTk4LTk3MTUtZGQ4MjViOWM4N2Q2In0sImVtYWlsIjoiZ2FuZ2Vzd2FyYWpqLjIzYWltQGtvbmd1LmVkdSIsIm5hbWUiOiJnYW5nZXN3YXJhIiwicm9sbE5vIjoiMjNhbHIwMjUiLCJhY2Nlc3NDb2RlIjoiUnlaQmN5IiwiY2xpZW50SUQiOiI4NmE3ODNhZC1mMTMyLTQxOTgtOTcxNS1kZDgyNWI5Yzg3ZDYiLCJjbGllbnRTZWNyZXQiOiJrcVRmam5nYkpEQnFienRwIn0.Oo3CnMaEOUlLbGCHED_1twGshcDD9dy8VC3CQDbP2is' })
//     .then(response => {
//         if (!response.ok) {
//             return response.text().then(text => {
//                 throw new Error(`HTTP ${response.status} ${response.statusText}${text ? ' - ' + text : ''}`);
//             });
//         }
//         return response.json();
//     })
//     .then(data => {
//         if (!Array.isArray(data)) {
//             throw new Error('Unexpected response format: expected an array');
//         }
//         data.forEach(notification => {
//             let li = document.createElement('li');
//             li.textContent = notification.message;
//             notifications.appendChild(li);
//         });
//     })
//     .catch(err => {
//         console.error(err);
//         let li = document.createElement('li');
//         li.textContent = `Error loading notifications: ${err.message}`;
//         notifications.appendChild(li);
//     });

{
    "notifications" [
        {
            "ID": "2d9eb25a-89e4-48d7-9f62-25e24e0360c3",
            "Type": "Event",
            "Message": "farewell",
            "Timestamp": "2026-05-17 13:57:22"
        },
        {
            "ID": "8dee76f4-9c6e-416d-a8e1-7209fe5ffc7f",
            "Type": "Event",
            "Message": "traditional-day",
            "Timestamp": "2026-05-17 06:27:08"
        },
        {
            "ID": "fe150ac7-7ee8-4ad0-be71-0e6dc501f339",
            "Type": "Placement",
            "Message": "Broadcom Inc. hiring",
            "Timestamp": "2026-05-17 20:56:54"
        },
        {
            "ID": "6587bce7-08a8-42d5-9183-bcc128c1b5d4",
            "Type": "Result",
            "Message": "external",
            "Timestamp": "2026-05-17 20:56:40"
        },
        {
            "ID": "640020bd-abe3-4750-bb7f-2ceff476e857",
            "Type": "Placement",
            "Message": "Visa Inc. hiring",
            "Timestamp": "2026-05-17 19:56:26"
        },
        {
            "ID": "d8e3084b-b81d-4d44-9bf2-cd796588a49c",
            "Type": "Event",
            "Message": "cult-fest",
            "Timestamp": "2026-05-17 13:26:12"
        },
        {
            "ID": "9e94e41f-fb20-45c6-acfe-10691ad2c920",
            "Type": "Placement",
            "Message": "Apple Inc. hiring",
            "Timestamp": "2026-05-18 04:55:58"
        },
        {
            "ID": "9e14a1d5-1a12-495a-848f-f83af15362d3",
            "Type": "Event",
            "Message": "farewell",
            "Timestamp": "2026-05-17 20:25:44"
        },
        {
            "ID": "c4bebfeb-520c-4bb8-a386-8bd739a51ce2",
            "Type": "Placement",
            "Message": "Berkshire Hathaway Inc. hiring",
            "Timestamp": "2026-05-17 08:25:30"
        },
        {
            "ID": "e8f2105c-058b-4085-ac6f-a6409481e34d",
            "Type": "Result",
            "Message": "mid-sem",
            "Timestamp": "2026-05-17 08:25:16"
        },
        {
            "ID": "5a7a4192-2911-4faa-bb94-66b3ae07a60e",
            "Type": "Placement",
            "Message": "Marriott International Inc. hiring",
            "Timestamp": "2026-05-17 19:25:02"
        },
        {
            "ID": "ba2aa43a-6adf-459c-97ec-85ffa6186cc6",
            "Type": "Placement",
            "Message": "Amgen Inc. hiring",
            "Timestamp": "2026-05-18 04:24:48"
        },
        {
            "ID": "ccf6b5ca-ab37-45c1-8d00-7e1c0e136e45",
            "Type": "Result",
            "Message": "mid-sem",
            "Timestamp": "2026-05-17 10:54:34"
        },
        {
            "ID": "bcf058b4-402a-478c-b09c-35130f89ef12",
            "Type": "Placement",
            "Message": "Alphabet Inc. Class A hiring",
            "Timestamp": "2026-05-17 10:54:20"
        },
        {
            "ID": "f8ea002d-f2f8-41d5-b14a-a6831b01eda1",
            "Type": "Event",
            "Message": "induction",
            "Timestamp": "2026-05-17 10:54:06"
        },
        {
            "ID": "49e39e5a-40a7-418a-a602-faab5ebfa42c",
            "Type": "Event",
            "Message": "farewell",
            "Timestamp": "2026-05-17 18:23:52"
        },
        {
            "ID": "cf814d8f-972a-4ae7-b9a6-056ea2598455",
            "Type": "Placement",
            "Message": "PayPal Holdings Inc. hiring",
            "Timestamp": "2026-05-17 13:53:38"
        },
        {
            "ID": "bb9775c2-5f59-4944-991d-2b83600339db",
            "Type": "Placement",
            "Message": "Alphabet Inc. Class A hiring",
            "Timestamp": "2026-05-17 21:53:24"
        },
        {
            "ID": "1795ba8d-afb8-44ca-9cb3-10142e494b07",
            "Type": "Event",
            "Message": "traditional-day",
            "Timestamp": "2026-05-17 10:53:10"
        },
        {
            "ID": "86d77b03-88d8-4f69-b6ea-b692a49cf3a9",
            "Type": "Event",
            "Message": "traditional-day",
            "Timestamp": "2026-05-17 08:52:56"
        }
    ]
}

// notifications.map((items)=>(
//     items.map((item)=>{
//         console.log(item);
//     })
// ))

notifications.map((items,index)=>{
    (
        console.log(items.Type)
    )
})