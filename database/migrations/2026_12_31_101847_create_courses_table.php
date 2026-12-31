<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('name', 80);
            $table->string('day', 15);
            $table->unsignedTinyInteger('period_start');
            $table->unsignedTinyInteger('period_end');
            $table->string('time_start', 5);
            $table->string('time_end', 5);
            $table->string('room', 60)->nullable();
            $table->string('lecturer', 80)->nullable();
            $table->unsignedTinyInteger('total_weeks')->default(14);
            $table->string('accent_color', 7)->default('#2563eb');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};