// Adds the graph type to the users database
async function saveGraph(type) {
    const user = sessionStorage.getItem('user');

    const res = await fetch('/new-graph', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            type: type,
            user: user
        })
    })
    console.log(res.ok);
}