
from models.database import get_connection


class BranchModel:

    @staticmethod
    def get_all():
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT * FROM branches")
        branches = cursor.fetchall()

        connection.close()
        return [dict(branch) for branch in branches]

    @staticmethod
    def add(name, address, phone):
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute("""
            INSERT INTO branches (name, address, phone)
            VALUES (?, ?, ?)
        """, (name, address, phone))

        connection.commit()
        connection.close()

    @staticmethod
    def update(branch_id, name, address, phone):
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute("""
            UPDATE branches
            SET name = ?, address = ?, phone = ?
            WHERE id = ?
        """, (name, address, phone, branch_id))

        connection.commit()
        updated = cursor.rowcount
        connection.close()

        return updated > 0

    @staticmethod
    def delete(branch_id):
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            "DELETE FROM branches WHERE id = ?",
            (branch_id,)
        )

        connection.commit()
        deleted = cursor.rowcount
        connection.close()

        return deleted > 0
