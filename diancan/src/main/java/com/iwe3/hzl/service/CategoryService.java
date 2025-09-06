package com.iwe3.hzl.service;

import com.iwe3.hzl.util.Result;

public interface CategoryService {

    //查询所有的分类和菜
    Result getAllCategory(String keyWord);

    Result getDrinkMenu();

    Result getDessertMenu();

    Result getSpecialMenu();
}
