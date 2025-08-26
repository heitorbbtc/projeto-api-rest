import { Router } from "express";
import { myMiddleWare } from "../middlewares/my-middleware";
import { ProductsController } from "../controllers/products-controller";

const productsRoutes = Router()
const productsController = new ProductsController()

productsRoutes.get("/", productsController.index)

// Middleware local em uma rota especifica
productsRoutes.post("/", myMiddleWare, productsController.create)

export {productsRoutes}