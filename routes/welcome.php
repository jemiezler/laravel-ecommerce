<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware('guest')->group(function () {
    Route::get('/welcome', function () {
        return Inertia::render('welcome');
    })->name('welcome');
});