<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')->constrained()->cascadeOnDelete();
            $table->unsignedTinyInteger('week');
            $table->string('status', 10); // PRESENT atau ABSENT
            $table->timestamps();

            $table->unique(['course_id', 'week']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('attendances');
    }
};