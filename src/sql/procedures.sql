-- процедура для додавання клієнта
CREATE PROCEDURE AddNewClient
    @FirstName NVARCHAR(100),
    @LastName NVARCHAR(100),
    @PhoneNumber NVARCHAR(20),
    @Email NVARCHAR(100),
    @Address NVARCHAR(300),
    @ClientType_ID INT
AS
BEGIN
    BEGIN TRY
        INSERT INTO Client (FirstName, LastName, PhoneNumber, Email, [Address], ClientType_ID)
        VALUES (@FirstName, @LastName, @PhoneNumber, @Email, @Address, @ClientType_ID);
        
        SELECT 'Клієнта успішно додано' AS Message, SCOPE_IDENTITY() AS NewClientID;
    END TRY
    BEGIN CATCH
        DECLARE @ErrorMessage NVARCHAR(4000);
        SET @ErrorMessage = ERROR_MESSAGE();
        
        IF @ErrorMessage LIKE '%UNIQUE%' OR @ErrorMessage LIKE '%duplicate%'
            THROW 50001, 'Клієнт з таким email або телефоном вже існує', 1;
        ELSE IF @ErrorMessage LIKE '%FOREIGN KEY%'
            THROW 50002, 'Вказаний тип клієнта не існує', 1;
        ELSE
            THROW 50000, @ErrorMessage, 1;
    END CATCH
END;
GO

-- скалярна функція для підрахунку статусів
CREATE FUNCTION GetOrdersCountByStatus(@Status NVARCHAR(100))
RETURNS INT
AS
BEGIN
    DECLARE @Count INT;
    SELECT @Count = COUNT(*) 
    FROM [Order] 
    WHERE [Status] = @Status;
    RETURN @Count;
END;
GO

-- таблична функція для деталей замовлення
CREATE FUNCTION GetOrderDetails(@OrderID INT)
RETURNS TABLE
AS
RETURN
    SELECT 
        o.Order_ID,
        o.DateOfOrder,
        o.Status,
        o.TotalAmount,
        c.FirstName + ' ' + c.LastName AS ClientName,
        car.Brand + ' ' + car.Model AS CarInfo,
        r.DescriptionOfWorks,
        m.FirstName + ' ' + m.LastName AS MasterName
    FROM [Order] o
    JOIN Car car ON o.Car_ID = car.Car_ID
    JOIN Client c ON car.Client_ID = c.Client_ID
    LEFT JOIN Repair r ON o.Order_ID = r.Order_ID
    LEFT JOIN [Master] m ON r.Master_ID = m.Master_ID
    WHERE o.Order_ID = @OrderID;
GO

-- оновлення статусу
CREATE PROCEDURE UpdateOrderStatus
    @OrderID INT,
    @NewStatus NVARCHAR(100)
AS
BEGIN
    BEGIN TRY
        IF NOT EXISTS (SELECT 1 FROM [Order] WHERE Order_ID = @OrderID)
            THROW 51000, 'Заказ з вказаним ID не знайдено', 1;
            
        IF @NewStatus NOT IN ('Виконано', 'В роботі', 'Скасовано', 'Очікується')
            THROW 51001, 'Недопустимий статус заказу', 1;
            
        DECLARE @CurrentStatus NVARCHAR(100);
        SELECT @CurrentStatus = [Status] FROM [Order] WHERE Order_ID = @OrderID;
        
        IF @CurrentStatus = 'Виконано' AND @NewStatus != 'Виконано'
            THROW 51002, 'Не можна змінити статус виконаного заказу', 1;
            
        UPDATE [Order] 
        SET [Status] = @NewStatus
        WHERE Order_ID = @OrderID;
        
        SELECT 'Статус заказу успішно оновлено' AS Message;
    END TRY
    BEGIN CATCH
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        DECLARE @ErrorSeverity INT = ERROR_SEVERITY();
        DECLARE @ErrorState INT = ERROR_STATE();
        
        RAISERROR(@ErrorMessage, @ErrorSeverity, @ErrorState);
    END CATCH
END;
GO