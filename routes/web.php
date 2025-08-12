<?php

use Illuminate\Support\Facades\Route;

// Route::view('/', 'home');
// Route::view('/todos', 'todos');

Route::get('/{any?}', function () {
    return view('home');
})->where('any', '.*');


