const express = require("express")
const cors = require("cors")
const app = express()

app.use(cors())

app.use(express.json())

const PORT = 3009

let task = [
    {
        id: 1,
        title: "Belajar di EISD",
        completed: false
    }
]

app.get("/task", async (req, res) => {
    try{

        const data = await new Promise((resolve) => {
            setTimeout(() => resolve(task), 500)
        })

        res.status(200).json({
            success: true,
            data: data
        })
    }
    catch {
        res.status(500).json({
            success: false,
            message: "Server error"
        })
    }
})

app.get("/task/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const data = await new Promise((resolve) => {
            setTimeout(() => {
                const foundTask = task.find((t) => t.id === id);
                resolve(foundTask);
            }, 300);
        });

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "Task tidak ditemukan"
            });
        }

        res.status(200).json({
            success: true,
            data: data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});

app.post("/task", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Title wajib diisi"
            });
        }

        const newTask = await new Promise((resolve) => {
            setTimeout(() => {
                const newId = task.length > 0 ? Math.max(...task.map(t => t.id)) + 1 : 1;
                const createdTask = {
                    id: newId,
                    title: title,
                    completed: false
                };
                task.push(createdTask);
                resolve(createdTask);
            }, 300);
        });

        res.status(201).json({
            success: true,
            data: newTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});

app.put("/task/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { title, completed } = req.body;

        const updatedTask = await new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = task.findIndex((t) => t.id === id);
                if (index === -1) {
                    resolve(null);
                } else {
                    if (title !== undefined) task[index].title = title;
                    if (completed !== undefined) task[index].completed = completed;
                    resolve(task[index]);
                }
            }, 300);
        });

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task tidak ditemukan"
            });
        }

        res.status(200).json({
            success: true,
            data: updatedTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});

app.delete("/task/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const isDeleted = await new Promise((resolve) => {
            setTimeout(() => {
                const index = task.findIndex((t) => t.id === id);
                if (index === -1) {
                    resolve(false);
                } else {
                    task.splice(index, 1);
                    resolve(true);
                }
            }, 300);
        });

        if (!isDeleted) {
             return res.status(404).json({
                success: false,
                message: "Task tidak ditemukan"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task berhasil dihapus"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
})

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`)
})



