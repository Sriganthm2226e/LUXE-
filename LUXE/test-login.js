async function testLogin() {
    try {
        const response = await fetch('http://127.0.0.1:8000/api/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'admin', password: 'admin123' })
        });
        const data = await response.json();
        console.log(response.status, data);
    } catch (err) {
        console.error(err);
    }
}
testLogin();
