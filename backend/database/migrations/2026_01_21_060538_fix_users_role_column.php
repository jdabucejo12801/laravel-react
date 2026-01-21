<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Drop the check constraint
        \DB::statement("
            DECLARE @sql NVARCHAR(MAX) = '';
            SELECT @sql += 'ALTER TABLE users DROP CONSTRAINT ' + name + ';'
            FROM sys.check_constraints
            WHERE parent_object_id = OBJECT_ID('users')
            AND COL_NAME(parent_object_id, parent_column_id) = 'role';
            EXEC(@sql);
        ");

        // Drop existing default constraint
        \DB::statement("
            DECLARE @sql NVARCHAR(MAX) = '';
            SELECT @sql += 'ALTER TABLE users DROP CONSTRAINT ' + name + ';'
            FROM sys.default_constraints
            WHERE parent_object_id = OBJECT_ID('users')
            AND COL_NAME(parent_object_id, parent_column_id) = 'role';
            EXEC(@sql);
        ");

        // Alter the column to string type
        \DB::statement("ALTER TABLE users ALTER COLUMN role NVARCHAR(20) NOT NULL");

        // Add default constraint
        \DB::statement("ALTER TABLE users ADD CONSTRAINT DF_users_role DEFAULT 'staff' FOR role");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // This is not reversible
    }
};
