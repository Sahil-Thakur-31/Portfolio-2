// Typing

var typed = new Typed(".typing", {
    strings: ["","Web Designer", "Web Developer", "Graphic Designer", "Youtuber"],
    typeSpeed: 100,
    BackSpeed: 60,
    loop: true
});

//Aside

const nav = document.querySelector(".nav"),
    navList = nav.querySelectorAll("li"),
    totalNavList = navList.length;
    allSection = document.querySelectorAll(".section"),
    totalSection = allSection.length;
    for(let i=0; i<totalNavList; i++)
    {
        const a = navList[i].querySelector("a");
        a.addEventListener("click", function()
        {
            removeBackSection();
            for(let j=0; j<totalNavList;j++)
            {
                if(navList[j].querySelector("a").classList.contains("active"))
                {
                    addBackSection(j);
                }
                navList[j].querySelector("a").classList.remove("active")
            }
            this.classList.add("active")
            showSection(this);
            if(window.innerWidth < 1200){
                asideSectionTogglerBtn();
            }
        })
    }

    function removeBackSection()
    {
        for(let i=0; i<totalSection; i++){
            allSection[i].classList.remove("back-section");
        }
    }

    function addBackSection(num){
        allSection[num].classList.add("back-section");
    }

    function showSection(element)
    {
        for(let i=0; i<totalSection; i++)
        {
            allSection[i].classList.remove("active");
        }
        const target=element.getAttribute("href").split("#")[1];
        document.querySelector("#" + target).classList.add("active");
    }

    function updateNav(element)
    {
        for(let i=0; i<totalNavList; i++)
        {
            navList[i].querySelector("a").classList.remove("active");
            const target=element.getAttribute("href").split("#")[1];
            if(target === navList[i].querySelector("a").getAttribute("href").split("#")[1])
            {
                navList[i].querySelector("a").classList.add("active")
            }
        }
    }
    document.querySelector(".hire-me").addEventListener("click", function()
    {
        const sectionIndex =this.querySelector("data-section-index");
        
        showSection(this);
        updateNav(this);
        removeBackSection();
        addBackSection(sectionIndex);
    })
    const navTogglerBtn = document.querySelector(".nav-toggler"),
        aside = document.querySelector(".aside");
        navTogglerBtn.addEventListener("click", () =>
        {
            asideSectionTogglerBtn()
        })
        function asideSectionTogglerBtn()
        {
            aside.classList.toggle("open");
            navTogglerBtn.classList.toggle("open")
            for(let i=0; i<totalSection; i++)
            {
                allSection[i].classList.toggle("open");
            }
        }

//Contact Form

document.getElementById('sendMessageBtn').addEventListener('click', function(event) {
        event.preventDefault();  // Prevent form from reloading page

        // Collect data from form
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Prepare data for Google Apps Script
        const formData = {
            name: name,
            email: email,
            subject: subject,
            message: message
        };

        // Send data to Google Apps Script via Fetch API
        fetch('https://script.google.com/macros/s/AKfycbzhjDgv1lbglSs2_HpaUoslRRKQw8_UbrR4giQr35M/dev', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.result === 'success') {
                alert('Message sent successfully!');
                // Clear form fields after successful submission
                document.getElementById('name').value = '';
                document.getElementById('email').value = '';
                document.getElementById('subject').value = '';
                document.getElementById('message').value = '';
            } else {
                alert('Failed to send message.');
            }
        })
        .catch(error => console.error('Error:', error));
    });
