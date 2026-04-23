-- CreateTable
CREATE TABLE "_OrderToPaymentMethod" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_OrderToPaymentMethod_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_DeliveryOptionToOrder" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_DeliveryOptionToOrder_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_OrderToPaymentMethod_B_index" ON "_OrderToPaymentMethod"("B");

-- CreateIndex
CREATE INDEX "_DeliveryOptionToOrder_B_index" ON "_DeliveryOptionToOrder"("B");

-- AddForeignKey
ALTER TABLE "_OrderToPaymentMethod" ADD CONSTRAINT "_OrderToPaymentMethod_A_fkey" FOREIGN KEY ("A") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrderToPaymentMethod" ADD CONSTRAINT "_OrderToPaymentMethod_B_fkey" FOREIGN KEY ("B") REFERENCES "PaymentMethod"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DeliveryOptionToOrder" ADD CONSTRAINT "_DeliveryOptionToOrder_A_fkey" FOREIGN KEY ("A") REFERENCES "DeliveryOption"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DeliveryOptionToOrder" ADD CONSTRAINT "_DeliveryOptionToOrder_B_fkey" FOREIGN KEY ("B") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
