const API = 'https://api.github.com/users/'

const main = document.getElementById("main")
const form = document.getElementById("form")
const search = document.getElementById("search")

async function getUser(username) {
    try {
        const { data } = await axios(API + username)

        userCard(data)
        getRepos(username)
    } catch(error) {
        if(error.response.status == 404) {
            errorCard("No github profile with this username")
        }
    }
}

async function getRepos(username) {
    try {
        const { data } = await axios(API + username + '/repos?sort=created')

        addRepoToCard(data)
    } catch(error) {
        errorCard('Problem fetching github repo')
    }
}

function userCard(user) {
    const userID = user.name || user.login
    const userBio = user.bio ? `<p>${user.bio}</p>` : ''
    const cardHTML = `
    <div class="card">
    <div>
        <img src="${user.avatar_url}" alt="${user.name}" class="avatar">
        </div>
        <div class="user-info">
            <h2>${userID}</h2>
            ${userBio}
            <ul>
                <li>${user.followers} <strong>Followers</strong></li>
                <li>${user.following}   <strong>Following</strong></li>
                <li>${user.public_repos} <strong>Repositories</strong></li>
            </ul>
            
            <div id="repos"></div>
        </div>
    </div>
    `
    main.innerHTML = cardHTML

}

function errorCard(msg) {
    const cardHTML = `
        <div class="card">
            <h1>${msg}</h1>
        </div>
    `

    main.innerHTML= cardHTML
}

function addRepoToCard(repos) {
    const repoEl = document.getElementById('repos')

    repos
        .slice(0, 5)
        .forEach(repo => {
            const repoLink = document.createElement('a')
            repoLink.classList.add('repo')
            repoLink.href = repo.html_url
            repoLink.target = '_blank'
            repoLink.innerText = repo.name

            repoEl.appendChild(repoLink)
        })
}

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const user = search.value

    if(user) {
        getUser(user)

        search.value = ''
    }
})