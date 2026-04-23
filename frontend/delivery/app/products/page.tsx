import { getProducts } from '@/services/api'
import { Product } from '@/types/products'

export default async function ProductsPage() {
    try {
        const produtos: Product[] = await getProducts()
        return (
            <div>
                <h1>Produtos</h1>

                {produtos.map((product) => (
                    <div key={product.id}>
                        <p>{product.name}</p>
                        <p>{product.description}</p>
                        <p>{product.price}</p>
                    </div>
                ))}
            </div>
        )
    } catch (error) {
        return <p>Erro ao carregar produtos</p>
    }
}