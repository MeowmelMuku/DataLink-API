package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.AdDao;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service //标记当前类是业务层类
public class AdServiceImpl implements AdService {

    @Autowired
    private AdDao adDao;

    @Override
    public Result getAllAd() {
        Result result = new Result();
        result.setData(adDao.getAllAd());
        return result;
    }
}
