
from models.database import get_connection


class MedicineModel:

    @staticmethod
    def get_all():
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT * FROM medicines")
        medicines = cursor.fetchall()

        connection.close()
        return [dict(medicine) for medicine in medicines]

    @staticmethod
    def add(name, category, quantity, price, expiry_date, branch):
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute("""
            INSERT INTO medicines
            (name, category, quantity, price, expiry_date, branch)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (name, category, quantity, price, expiry_date, branch))

        connection.commit()
        connection.close()

    @staticmethod
    def update(medicine_id, name, category, quantity, price, expiry_date, branch):
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute("""
            UPDATE medicines
            SET name = ?,
                category = ?,
                quantity = ?,
                price = ?,
                expiry_date = ?,
                branch = ?
            WHERE id = ?
        """, (
            name, category, quantity, price,
            expiry_date, branch, medicine_id
        ))

        connection.commit()
        updated = cursor.rowcount
        connection.close()
        return updated > 0

    @staticmethod
    def delete(medicine_id):
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            "DELETE FROM medicines WHERE id = ?",
            (medicine_id,)
        )

        connection.commit()
        deleted = cursor.rowcount
        connection.close()
        return deleted > 0
