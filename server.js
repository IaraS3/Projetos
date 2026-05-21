import express from "express";
import cors from "cors";
import pool from "./database.js";


/**
 * Cria a instância do express.
 */
const  app  =  express();

/**
 * Dizendo para o express que vamos utilizar o
 * formato JSON no corpo das requisições.
 */
app.use(express.json());
app.use(cors());

// const users = [
//     {
//         id:1,
//         name:"Eric",
//         email:"eric@eric.com"
//     },
//     {   
//         id:2,
//         name:"Gregorio",
//         email:"gregorio@eric.com",
//     },
// ];

app.get('/clientes', async(req, res) => {
    // 
    const [rows] = await pool.execute("SELECT * FROM clientes;")
    
    if (rows.length === 0) {
        return res.json({message:"Nenhuma informação encontrada"})
    }
    res.json(rows);
});

app.get("/:id",(req, res) => {
    const { id } = req.params;

    const getUserById = users.find((user) => user.id === id)
    return console.log(getUserById);
});

//() => {} : sempre uma função, nem sempre precisa do FUNCTION

//Função
app.post("/clientes", async (req, res) => {
    const {nome, email, telefone, cidade, estado} = req.body

    if(
        nome === "" || // || = ou 
        !email || //! = testar se a variavel está vazia
        !telefone ||
        !cidade ||
        !estado
    ){
        return res.json(
            {message: "Todos os campos são obrigatórios"}
        );
    }

    const [[verifyEmail]] = await pool.execute(
        "SELECT email FROM clientes WHERE email = ?",
        [email],
    );


    if (verifyEmail?.email === email) {
        return res.json({
            message: "Email já cadastrado!",
        });
    }

    // console.log("email: " + email);
    
    const [row] = await pool.execute(
    "INSERT INTO clientes (nome, email,telefone, cidade, estado) VALUES (?, ?, ?, ?, ?);",
    [nome, email, telefone, cidade, estado],
    );

    if(row.affectedRows === 0){
        return res.json({
            message: "Não foi possivel realizar o cadastro!"
        })
    }

    return res.json(
        {
            message: "Cadastro realizado com sucesso!",
        });
});

//Metodo put: atualiza dados na rota
app.put("/clientes/:id", async (req, res) => {
    const id = Number(req.params.id);
    const {nome, email, telefone, cidade, estado} = req.body

    if(
        nome === "" || // || = ou 
        !email || //! = testar se a variavel está vazia
        !telefone ||
        !cidade ||
        !estado
    ){
        return res.json(
            {message: "Todos os campos são obrigatórios"}
        );
    }

    const [[verifyEmail]] = await pool.execute(
        "SELECT email FROM clientes WHERE email = ?",
        [email],
    );


    if (verifyEmail?.email === email) {
        return res.json({
            message: "Email já cadastrado com outro cliente!",
        });
    }

    const [getCliente] = await pool.execute(
        "SELECT * FROM clientes WHERE id_cliente = ?;",
        [id],
    );

    if (getCliente.length === 0) {
        return res.json({
            message: "Cliente não encontrado!"
        });
    }

    const [row] = await pool.execute(
        `
        UPDATE clientes SET
        nome = ?,
        email = ?,
        telefone = ?,
        cidade = ?,
        estado = ?
        WHERE id_cliente = ?;
        `, [
            nome,
            email,
            telefone,
            cidade,
            estado,
            id
        ]
    );

    return res.json({
        message: "Cliente atualizado com sucesso!"
    });
});

//Querry
app.delete("/clientes/:id", async (req, res) => {
    const id = Number(req.params.id);

    const [row] = await pool.execute(
        "DELETE FROM clientes WHERE id_cliente = ?",
        [id],
    );

    return res.json({
        message: "Cliente deletado com sucesso"
    });
});

/**
 * Inicia o servidor na porta 4000. 
 */
app.listen(5600, () => {
    console.log("Servidor executando em http://localhost:5600");
});    


